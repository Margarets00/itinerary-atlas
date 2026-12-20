import { gunzipSync } from "node:zlib";
import { pathToFileURL } from "node:url";
// \0rolldown/runtime.js
var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __getOwnPropNames$1 = Object.getOwnPropertyNames;
var __hasOwnProp$1 = Object.prototype.hasOwnProperty;
var __esmMin = (fn, res, err) => () => {
	if (err) throw err[0];
	try {
		return fn && (res = fn(fn = 0)), res;
	} catch (e) {
		throw err = [e], e;
	}
};
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp$1(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp$1(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var __copyProps$1 = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames$1(from)) if (!__hasOwnProp$1.call(to, key) && key !== except) {
			desc = __getOwnPropDesc$1(from, key);
			__defProp$1(to, key, {
				get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
				enumerable: !desc || desc.enumerable
			});
		}
	}
	return to;
};
var __toCommonJS$1 = (mod) => __hasOwnProp$1.call(mod, "module.exports") ? mod["module.exports"] : __copyProps$1(__defProp$1({}, "__esModule", { value: true }), mod);
var __requireESM = /* @__PURE__ */ (() => {
	var cache = /* @__PURE__ */ new WeakMap();
	return (mod) => {
		var value = cache.get(mod);
		if (value) return value;
		value = __toCommonJS$1(mod);
		cache.set(mod, value);
		return value;
	};
})();
// node_modules/tslib/tslib.es6.mjs
var tslib_es6_exports = /* @__PURE__ */ __exportAll({
	__addDisposableResource: () => __addDisposableResource,
	__assign: () => __assign,
	__asyncDelegator: () => __asyncDelegator,
	__asyncGenerator: () => __asyncGenerator,
	__asyncValues: () => __asyncValues,
	__await: () => __await,
	__awaiter: () => __awaiter,
	__classPrivateFieldGet: () => __classPrivateFieldGet,
	__classPrivateFieldIn: () => __classPrivateFieldIn,
	__classPrivateFieldSet: () => __classPrivateFieldSet,
	__createBinding: () => __createBinding,
	__decorate: () => __decorate,
	__disposeResources: () => __disposeResources,
	__esDecorate: () => __esDecorate,
	__exportStar: () => __exportStar,
	__extends: () => __extends,
	__generator: () => __generator,
	__importDefault: () => __importDefault,
	__importStar: () => __importStar,
	__makeTemplateObject: () => __makeTemplateObject,
	__metadata: () => __metadata,
	__param: () => __param,
	__propKey: () => __propKey,
	__read: () => __read,
	__rest: () => __rest,
	__rewriteRelativeImportExtension: () => __rewriteRelativeImportExtension,
	__runInitializers: () => __runInitializers,
	__setFunctionName: () => __setFunctionName,
	__spread: () => __spread,
	__spreadArray: () => __spreadArray,
	__spreadArrays: () => __spreadArrays,
	__values: () => __values,
	default: () => tslib_es6_default
});
function __extends(d, b) {
	if (typeof b !== "function" && b !== null) throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
	extendStatics(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
function __rest(s, e) {
	var t = {};
	for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
	if (s != null && typeof Object.getOwnPropertySymbols === "function") {
		for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
	}
	return t;
}
function __decorate(decorators, target, key, desc) {
	var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
	if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
	else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
	return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function __param(paramIndex, decorator) {
	return function(target, key) {
		decorator(target, key, paramIndex);
	};
}
function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
	function accept(f) {
		if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected");
		return f;
	}
	var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
	var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
	var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
	var _, done = false;
	for (var i = decorators.length - 1; i >= 0; i--) {
		var context = {};
		for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
		for (var p in contextIn.access) context.access[p] = contextIn.access[p];
		context.addInitializer = function(f) {
			if (done) throw new TypeError("Cannot add initializers after decoration has completed");
			extraInitializers.push(accept(f || null));
		};
		var result = (0, decorators[i])(kind === "accessor" ? {
			get: descriptor.get,
			set: descriptor.set
		} : descriptor[key], context);
		if (kind === "accessor") {
			if (result === void 0) continue;
			if (result === null || typeof result !== "object") throw new TypeError("Object expected");
			if (_ = accept(result.get)) descriptor.get = _;
			if (_ = accept(result.set)) descriptor.set = _;
			if (_ = accept(result.init)) initializers.unshift(_);
		} else if (_ = accept(result)) {
			if (kind === "field") initializers.unshift(_);
			else descriptor[key] = _;
		}
	}
	if (target) Object.defineProperty(target, contextIn.name, descriptor);
	done = true;
}
function __runInitializers(thisArg, initializers, value) {
	var useValue = arguments.length > 2;
	for (var i = 0; i < initializers.length; i++) value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
	return useValue ? value : void 0;
}
function __propKey(x) {
	return typeof x === "symbol" ? x : "".concat(x);
}
function __setFunctionName(f, name, prefix) {
	if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
	return Object.defineProperty(f, "name", {
		configurable: true,
		value: prefix ? "".concat(prefix, " ", name) : name
	});
}
function __metadata(metadataKey, metadataValue) {
	if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
}
function __awaiter(thisArg, _arguments, P, generator) {
	function adopt(value) {
		return value instanceof P ? value : new P(function(resolve) {
			resolve(value);
		});
	}
	return new (P || (P = Promise))(function(resolve, reject) {
		function fulfilled(value) {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		}
		function rejected(value) {
			try {
				step(generator["throw"](value));
			} catch (e) {
				reject(e);
			}
		}
		function step(result) {
			result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
		}
		step((generator = generator.apply(thisArg, _arguments || [])).next());
	});
}
function __generator(thisArg, body) {
	var _ = {
		label: 0,
		sent: function() {
			if (t[0] & 1) throw t[1];
			return t[1];
		},
		trys: [],
		ops: []
	}, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
	return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
		return this;
	}), g;
	function verb(n) {
		return function(v) {
			return step([n, v]);
		};
	}
	function step(op) {
		if (f) throw new TypeError("Generator is already executing.");
		while (g && (g = 0, op[0] && (_ = 0)), _) try {
			if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
			if (y = 0, t) op = [op[0] & 2, t.value];
			switch (op[0]) {
				case 0:
				case 1:
					t = op;
					break;
				case 4:
					_.label++;
					return {
						value: op[1],
						done: false
					};
				case 5:
					_.label++;
					y = op[1];
					op = [0];
					continue;
				case 7:
					op = _.ops.pop();
					_.trys.pop();
					continue;
				default:
					if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
						_ = 0;
						continue;
					}
					if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
						_.label = op[1];
						break;
					}
					if (op[0] === 6 && _.label < t[1]) {
						_.label = t[1];
						t = op;
						break;
					}
					if (t && _.label < t[2]) {
						_.label = t[2];
						_.ops.push(op);
						break;
					}
					if (t[2]) _.ops.pop();
					_.trys.pop();
					continue;
			}
			op = body.call(thisArg, _);
		} catch (e) {
			op = [6, e];
			y = 0;
		} finally {
			f = t = 0;
		}
		if (op[0] & 5) throw op[1];
		return {
			value: op[0] ? op[1] : void 0,
			done: true
		};
	}
}
function __exportStar(m, o) {
	for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(o, p)) __createBinding(o, m, p);
}
function __values(o) {
	var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
	if (m) return m.call(o);
	if (o && typeof o.length === "number") return { next: function() {
		if (o && i >= o.length) o = void 0;
		return {
			value: o && o[i++],
			done: !o
		};
	} };
	throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function __read(o, n) {
	var m = typeof Symbol === "function" && o[Symbol.iterator];
	if (!m) return o;
	var i = m.call(o), r, ar = [], e;
	try {
		while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
	} catch (error) {
		e = { error };
	} finally {
		try {
			if (r && !r.done && (m = i["return"])) m.call(i);
		} finally {
			if (e) throw e.error;
		}
	}
	return ar;
}
/** @deprecated */
function __spread() {
	for (var ar = [], i = 0; i < arguments.length; i++) ar = ar.concat(__read(arguments[i]));
	return ar;
}
/** @deprecated */
function __spreadArrays() {
	for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
	for (var r = Array(s), k = 0, i = 0; i < il; i++) for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++) r[k] = a[j];
	return r;
}
function __spreadArray(to, from, pack) {
	if (pack || arguments.length === 2) {
		for (var i = 0, l = from.length, ar; i < l; i++) if (ar || !(i in from)) {
			if (!ar) ar = Array.prototype.slice.call(from, 0, i);
			ar[i] = from[i];
		}
	}
	return to.concat(ar || Array.prototype.slice.call(from));
}
function __await(v) {
	return this instanceof __await ? (this.v = v, this) : new __await(v);
}
function __asyncGenerator(thisArg, _arguments, generator) {
	if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
	var g = generator.apply(thisArg, _arguments || []), i, q = [];
	return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
		return this;
	}, i;
	function awaitReturn(f) {
		return function(v) {
			return Promise.resolve(v).then(f, reject);
		};
	}
	function verb(n, f) {
		if (g[n]) {
			i[n] = function(v) {
				return new Promise(function(a, b) {
					q.push([
						n,
						v,
						a,
						b
					]) > 1 || resume(n, v);
				});
			};
			if (f) i[n] = f(i[n]);
		}
	}
	function resume(n, v) {
		try {
			step(g[n](v));
		} catch (e) {
			settle(q[0][3], e);
		}
	}
	function step(r) {
		r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
	}
	function fulfill(value) {
		resume("next", value);
	}
	function reject(value) {
		resume("throw", value);
	}
	function settle(f, v) {
		if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
	}
}
function __asyncDelegator(o) {
	var i = {}, p;
	return verb("next"), verb("throw", function(e) {
		throw e;
	}), verb("return"), i[Symbol.iterator] = function() {
		return this;
	}, i;
	function verb(n, f) {
		i[n] = o[n] ? function(v) {
			return (p = !p) ? {
				value: __await(o[n](v)),
				done: false
			} : f ? f(v) : v;
		} : f;
	}
}
function __asyncValues(o) {
	if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
	var m = o[Symbol.asyncIterator], i;
	return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
		return this;
	}, i);
	function verb(n) {
		i[n] = o[n] && function(v) {
			return new Promise(function(resolve, reject) {
				v = o[n](v), settle(resolve, reject, v.done, v.value);
			});
		};
	}
	function settle(resolve, reject, d, v) {
		Promise.resolve(v).then(function(v) {
			resolve({
				value: v,
				done: d
			});
		}, reject);
	}
}
function __makeTemplateObject(cooked, raw) {
	if (Object.defineProperty) Object.defineProperty(cooked, "raw", { value: raw });
	else cooked.raw = raw;
	return cooked;
}
function __importStar(mod) {
	if (mod && mod.__esModule) return mod;
	var result = {};
	if (mod != null) {
		for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
	}
	__setModuleDefault(result, mod);
	return result;
}
function __importDefault(mod) {
	return mod && mod.__esModule ? mod : { default: mod };
}
function __classPrivateFieldGet(receiver, state, kind, f) {
	if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
	if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
	return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}
function __classPrivateFieldSet(receiver, state, value, kind, f) {
	if (kind === "m") throw new TypeError("Private method is not writable");
	if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
	if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
	return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
}
function __classPrivateFieldIn(state, receiver) {
	if (receiver === null || typeof receiver !== "object" && typeof receiver !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
	return typeof state === "function" ? receiver === state : state.has(receiver);
}
function __addDisposableResource(env, value, async) {
	if (value !== null && value !== void 0) {
		if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
		var dispose, inner;
		if (async) {
			if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
			dispose = value[Symbol.asyncDispose];
		}
		if (dispose === void 0) {
			if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
			dispose = value[Symbol.dispose];
			if (async) inner = dispose;
		}
		if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
		if (inner) dispose = function() {
			try {
				inner.call(this);
			} catch (e) {
				return Promise.reject(e);
			}
		};
		env.stack.push({
			value,
			dispose,
			async
		});
	} else if (async) env.stack.push({ async: true });
	return value;
}
function __disposeResources(env) {
	function fail(e) {
		env.error = env.hasError ? new _SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
		env.hasError = true;
	}
	var r, s = 0;
	function next() {
		while (r = env.stack.pop()) try {
			if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
			if (r.dispose) {
				var result = r.dispose.call(r.value);
				if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) {
					fail(e);
					return next();
				});
			} else s |= 1;
		} catch (e) {
			fail(e);
		}
		if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
		if (env.hasError) throw env.error;
	}
	return next();
}
function __rewriteRelativeImportExtension(path, preserveJsx) {
	if (typeof path === "string" && /^\.\.?\//.test(path)) return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
		return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
	});
	return path;
}
var extendStatics, __assign, __createBinding, __setModuleDefault, ownKeys, _SuppressedError, tslib_es6_default;
var init_tslib_es6 = __esmMin((() => {
	extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	__assign = function() {
		__assign = Object.assign || function __assign(t) {
			for (var s, i = 1, n = arguments.length; i < n; i++) {
				s = arguments[i];
				for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
			}
			return t;
		};
		return __assign.apply(this, arguments);
	};
	__createBinding = Object.create ? (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		var desc = Object.getOwnPropertyDescriptor(m, k);
		if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) desc = {
			enumerable: true,
			get: function() {
				return m[k];
			}
		};
		Object.defineProperty(o, k2, desc);
	}) : (function(o, m, k, k2) {
		if (k2 === void 0) k2 = k;
		o[k2] = m[k];
	});
	__setModuleDefault = Object.create ? (function(o, v) {
		Object.defineProperty(o, "default", {
			enumerable: true,
			value: v
		});
	}) : function(o, v) {
		o["default"] = v;
	};
	ownKeys = function(o) {
		ownKeys = Object.getOwnPropertyNames || function(o) {
			var ar = [];
			for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
			return ar;
		};
		return ownKeys(o);
	};
	_SuppressedError = typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
		var e = new Error(message);
		return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
	};
	tslib_es6_default = {
		__extends,
		__assign,
		__rest,
		__decorate,
		__param,
		__esDecorate,
		__runInitializers,
		__propKey,
		__setFunctionName,
		__metadata,
		__awaiter,
		__generator,
		__createBinding,
		__exportStar,
		__values,
		__read,
		__spread,
		__spreadArrays,
		__spreadArray,
		__await,
		__asyncGenerator,
		__asyncDelegator,
		__asyncValues,
		__makeTemplateObject,
		__importStar,
		__importDefault,
		__classPrivateFieldGet,
		__classPrivateFieldSet,
		__classPrivateFieldIn,
		__addDisposableResource,
		__disposeResources,
		__rewriteRelativeImportExtension
	};
}));
// node_modules/@supabase/realtime-js/dist/main/lib/websocket-factory.js
var require_websocket_factory = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.WebSocketFactory = void 0;
	/**
	* Utilities for creating WebSocket instances across runtimes.
	*/
	var WebSocketFactory = class {
		/**
		* Static-only utility – prevent instantiation.
		*/
		constructor() {}
		static detectEnvironment() {
			var _a;
			if (typeof WebSocket !== "undefined") return {
				type: "native",
				wsConstructor: WebSocket
			};
			const gt = globalThis;
			if (typeof globalThis !== "undefined" && typeof gt.WebSocket !== "undefined") return {
				type: "native",
				wsConstructor: gt.WebSocket
			};
			const gl = typeof global !== "undefined" ? global : void 0;
			if (gl && typeof gl.WebSocket !== "undefined") return {
				type: "native",
				wsConstructor: gl.WebSocket
			};
			if (typeof globalThis !== "undefined" && typeof gt.WebSocketPair !== "undefined" && typeof globalThis.WebSocket === "undefined") return {
				type: "cloudflare",
				error: "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",
				workaround: "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."
			};
			if (typeof globalThis !== "undefined" && gt.EdgeRuntime || typeof navigator !== "undefined" && ((_a = navigator.userAgent) === null || _a === void 0 ? void 0 : _a.includes("Vercel-Edge"))) return {
				type: "unsupported",
				error: "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",
				workaround: "Use serverless functions or a different deployment target for WebSocket functionality."
			};
			const _process = globalThis["process"];
			if (_process) {
				const processVersions = _process["versions"];
				if (processVersions && processVersions["node"]) return {
					type: "unsupported",
					error: "Node.js detected but native WebSocket not found.",
					workaround: "Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."
				};
			}
			return {
				type: "unsupported",
				error: "Unknown JavaScript runtime without WebSocket support.",
				workaround: "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."
			};
		}
		/**
		* Returns the best available WebSocket constructor for the current runtime.
		*
		* @category Realtime
		*
		* @example Example with error handling
		* ```ts
		* try {
		*   const WS = WebSocketFactory.getWebSocketConstructor()
		*   const socket = new WS('wss://example.com/socket')
		* } catch (error) {
		*   console.error('WebSocket not available in this environment.', error)
		* }
		* ```
		*/
		static getWebSocketConstructor() {
			const env = this.detectEnvironment();
			if (env.wsConstructor) return env.wsConstructor;
			let errorMessage = env.error || "WebSocket not supported in this environment.";
			if (env.workaround) errorMessage += `\n\nSuggested solution: ${env.workaround}`;
			throw new Error(errorMessage);
		}
		/**
		* Detects whether the runtime can establish WebSocket connections.
		*
		* @category Realtime
		*
		* @example Example in a Node.js script
		* ```ts
		* if (!WebSocketFactory.isWebSocketSupported()) {
		*   console.error('WebSockets are required for this script.')
		*   process.exitCode = 1
		* }
		* ```
		*/
		static isWebSocketSupported() {
			try {
				return this.detectEnvironment().type === "native";
			} catch (_a) {
				return false;
			}
		}
	};
	exports.WebSocketFactory = WebSocketFactory;
	exports.default = WebSocketFactory;
}));
// node_modules/@supabase/realtime-js/dist/main/lib/version.js
var require_version = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.version = void 0;
	exports.version = "2.120.1";
}));
// node_modules/@supabase/realtime-js/dist/main/lib/constants.js
var require_constants = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.CONNECTION_STATE = exports.TRANSPORTS = exports.CHANNEL_EVENTS = exports.CHANNEL_STATES = exports.SOCKET_STATES = exports.MAX_PUSH_BUFFER_SIZE = exports.WS_CLOSE_NORMAL = exports.POSTGRES_CHANGES_WAIT_ERROR_GRACE = exports.DEFAULT_POSTGRES_CHANGES_WAIT_TIMEOUT = exports.DEFAULT_TIMEOUT = exports.VERSION = exports.DEFAULT_VSN = exports.VSN_2_0_0 = exports.VSN_1_0_0 = exports.DEFAULT_VERSION = void 0;
	const version_1 = require_version();
	exports.DEFAULT_VERSION = `realtime-js/${version_1.version}`;
	exports.VSN_1_0_0 = "1.0.0";
	exports.VSN_2_0_0 = "2.0.0";
	exports.DEFAULT_VSN = exports.VSN_2_0_0;
	exports.VERSION = version_1.version;
	exports.DEFAULT_TIMEOUT = 1e4;
	/** Mirrors the Realtime server's own default for `postgres_changes_options.timeout`. */
	exports.DEFAULT_POSTGRES_CHANGES_WAIT_TIMEOUT = 15e3;
	/**
	* Headroom added to the join timeout when waiting on postgres_changes, covering the
	* CHANNEL_ERROR_BACKOFF_MS sleep (5s by default) the server takes before rejecting a join.
	*/
	exports.POSTGRES_CHANGES_WAIT_ERROR_GRACE = 1e4;
	exports.WS_CLOSE_NORMAL = 1e3;
	exports.MAX_PUSH_BUFFER_SIZE = 100;
	exports.SOCKET_STATES = {
		connecting: 0,
		open: 1,
		closing: 2,
		closed: 3
	};
	exports.CHANNEL_STATES = {
		closed: "closed",
		errored: "errored",
		joined: "joined",
		joining: "joining",
		leaving: "leaving"
	};
	exports.CHANNEL_EVENTS = {
		close: "phx_close",
		error: "phx_error",
		join: "phx_join",
		reply: "phx_reply",
		leave: "phx_leave",
		access_token: "access_token"
	};
	exports.TRANSPORTS = { websocket: "websocket" };
	exports.CONNECTION_STATE = {
		connecting: "connecting",
		open: "open",
		closing: "closing",
		closed: "closed"
	};
}));
// node_modules/@supabase/realtime-js/dist/main/lib/serializer.js
var require_serializer = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	var Serializer = class Serializer {
		constructor(allowedMetadataKeys) {
			this.HEADER_LENGTH = 1;
			this.USER_BROADCAST_PUSH_META_LENGTH = 6;
			this.KINDS = {
				userBroadcastPush: 3,
				userBroadcast: 4
			};
			this.BINARY_ENCODING = 0;
			this.JSON_ENCODING = 1;
			this.BROADCAST_EVENT = "broadcast";
			this.allowedMetadataKeys = Serializer.DEFAULT_METADATA_KEYS;
			this.allowedMetadataKeys = allowedMetadataKeys !== null && allowedMetadataKeys !== void 0 ? allowedMetadataKeys : Serializer.DEFAULT_METADATA_KEYS;
		}
		encode(msg, callback) {
			if (msg.event === this.BROADCAST_EVENT && !(msg.payload instanceof ArrayBuffer) && typeof msg.payload.event === "string") return callback(this._binaryEncodeUserBroadcastPush(msg));
			let payload = [
				msg.join_ref,
				msg.ref,
				msg.topic,
				msg.event,
				msg.payload
			];
			return callback(JSON.stringify(payload));
		}
		_binaryEncodeUserBroadcastPush(message) {
			var _a;
			if (this._isArrayBuffer((_a = message.payload) === null || _a === void 0 ? void 0 : _a.payload)) return this._encodeBinaryUserBroadcastPush(message);
			else return this._encodeJsonUserBroadcastPush(message);
		}
		_encodeBinaryUserBroadcastPush(message) {
			var _a, _b;
			const userPayload = (_b = (_a = message.payload) === null || _a === void 0 ? void 0 : _a.payload) !== null && _b !== void 0 ? _b : /* @__PURE__ */ new ArrayBuffer(0);
			return this._encodeUserBroadcastPush(message, this.BINARY_ENCODING, userPayload);
		}
		_encodeJsonUserBroadcastPush(message) {
			var _a, _b;
			const userPayload = (_b = (_a = message.payload) === null || _a === void 0 ? void 0 : _a.payload) !== null && _b !== void 0 ? _b : {};
			const encodedUserPayload = new TextEncoder().encode(JSON.stringify(userPayload)).buffer;
			return this._encodeUserBroadcastPush(message, this.JSON_ENCODING, encodedUserPayload);
		}
		_encodeUserBroadcastPush(message, encodingType, encodedPayload) {
			var _a, _b;
			const encoder = new TextEncoder();
			const topic = encoder.encode(message.topic);
			const ref = encoder.encode((_a = message.ref) !== null && _a !== void 0 ? _a : "");
			const joinRef = encoder.encode((_b = message.join_ref) !== null && _b !== void 0 ? _b : "");
			const userEvent = encoder.encode(message.payload.event);
			const rest = this.allowedMetadataKeys ? this._pick(message.payload, this.allowedMetadataKeys) : {};
			const metadata = encoder.encode(Object.keys(rest).length === 0 ? "" : JSON.stringify(rest));
			if (joinRef.length > 255) throw new Error(`joinRef length ${joinRef.length} exceeds maximum of 255`);
			if (ref.length > 255) throw new Error(`ref length ${ref.length} exceeds maximum of 255`);
			if (topic.length > 255) throw new Error(`topic length ${topic.length} exceeds maximum of 255`);
			if (userEvent.length > 255) throw new Error(`userEvent length ${userEvent.length} exceeds maximum of 255`);
			if (metadata.length > 255) throw new Error(`metadata length ${metadata.length} exceeds maximum of 255`);
			const metaLength = this.USER_BROADCAST_PUSH_META_LENGTH + joinRef.length + ref.length + topic.length + userEvent.length + metadata.length;
			const header = new ArrayBuffer(this.HEADER_LENGTH + metaLength);
			const view = new DataView(header);
			const bytes = new Uint8Array(header);
			let offset = 0;
			view.setUint8(offset++, this.KINDS.userBroadcastPush);
			view.setUint8(offset++, joinRef.length);
			view.setUint8(offset++, ref.length);
			view.setUint8(offset++, topic.length);
			view.setUint8(offset++, userEvent.length);
			view.setUint8(offset++, metadata.length);
			view.setUint8(offset++, encodingType);
			bytes.set(joinRef, offset);
			offset += joinRef.length;
			bytes.set(ref, offset);
			offset += ref.length;
			bytes.set(topic, offset);
			offset += topic.length;
			bytes.set(userEvent, offset);
			offset += userEvent.length;
			bytes.set(metadata, offset);
			offset += metadata.length;
			var combined = new Uint8Array(header.byteLength + encodedPayload.byteLength);
			combined.set(new Uint8Array(header), 0);
			combined.set(new Uint8Array(encodedPayload), header.byteLength);
			return combined.buffer;
		}
		decode(rawPayload, callback) {
			if (this._isArrayBuffer(rawPayload)) return callback(this._binaryDecode(rawPayload));
			if (typeof rawPayload === "string") {
				const [join_ref, ref, topic, event, payload] = JSON.parse(rawPayload);
				return callback({
					join_ref,
					ref,
					topic,
					event,
					payload
				});
			}
			return callback({});
		}
		_binaryDecode(buffer) {
			const view = new DataView(buffer);
			const kind = view.getUint8(0);
			const decoder = new TextDecoder();
			switch (kind) {
				case this.KINDS.userBroadcast: return this._decodeUserBroadcast(buffer, view, decoder);
			}
		}
		_decodeUserBroadcast(buffer, view, decoder) {
			const topicSize = view.getUint8(1);
			const userEventSize = view.getUint8(2);
			const metadataSize = view.getUint8(3);
			const payloadEncoding = view.getUint8(4);
			let offset = this.HEADER_LENGTH + 4;
			const topic = decoder.decode(buffer.slice(offset, offset + topicSize));
			offset = offset + topicSize;
			const userEvent = decoder.decode(buffer.slice(offset, offset + userEventSize));
			offset = offset + userEventSize;
			const metadata = decoder.decode(buffer.slice(offset, offset + metadataSize));
			offset = offset + metadataSize;
			const payload = buffer.slice(offset, buffer.byteLength);
			const parsedPayload = payloadEncoding === this.JSON_ENCODING ? JSON.parse(decoder.decode(payload)) : payload;
			const data = {
				type: this.BROADCAST_EVENT,
				event: userEvent,
				payload: parsedPayload
			};
			if (metadataSize > 0) data["meta"] = JSON.parse(metadata);
			return {
				join_ref: null,
				ref: null,
				topic,
				event: this.BROADCAST_EVENT,
				payload: data
			};
		}
		_isArrayBuffer(buffer) {
			var _a;
			return buffer instanceof ArrayBuffer || ((_a = buffer === null || buffer === void 0 ? void 0 : buffer.constructor) === null || _a === void 0 ? void 0 : _a.name) === "ArrayBuffer";
		}
		_pick(obj, keys) {
			if (!obj || typeof obj !== "object") return {};
			return Object.fromEntries(Object.entries(obj).filter(([key]) => keys.includes(key)));
		}
	};
	/**
	* Keys the server reads as frame metadata rather than user payload. Anything not listed here is
	* dropped, so a caller cannot smuggle arbitrary control keys through.
	*/
	Serializer.DEFAULT_METADATA_KEYS = ["persist"];
	exports.default = Serializer;
}));
// node_modules/@supabase/realtime-js/dist/main/lib/transformers.js
var require_transformers = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Helpers to convert the change Payload into native JS types.
	*/
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.httpEndpointURL = exports.toTimestampString = exports.toArray = exports.toJson = exports.toNumber = exports.toBoolean = exports.convertCell = exports.convertColumn = exports.convertChangeData = exports.PostgresTypes = void 0;
	var PostgresTypes;
	(function(PostgresTypes) {
		PostgresTypes["abstime"] = "abstime";
		PostgresTypes["bool"] = "bool";
		PostgresTypes["date"] = "date";
		PostgresTypes["daterange"] = "daterange";
		PostgresTypes["float4"] = "float4";
		PostgresTypes["float8"] = "float8";
		PostgresTypes["int2"] = "int2";
		PostgresTypes["int4"] = "int4";
		PostgresTypes["int4range"] = "int4range";
		PostgresTypes["int8"] = "int8";
		PostgresTypes["int8range"] = "int8range";
		PostgresTypes["json"] = "json";
		PostgresTypes["jsonb"] = "jsonb";
		PostgresTypes["money"] = "money";
		PostgresTypes["numeric"] = "numeric";
		PostgresTypes["oid"] = "oid";
		PostgresTypes["reltime"] = "reltime";
		PostgresTypes["text"] = "text";
		PostgresTypes["time"] = "time";
		PostgresTypes["timestamp"] = "timestamp";
		PostgresTypes["timestamptz"] = "timestamptz";
		PostgresTypes["timetz"] = "timetz";
		PostgresTypes["tsrange"] = "tsrange";
		PostgresTypes["tstzrange"] = "tstzrange";
	})(PostgresTypes || (exports.PostgresTypes = PostgresTypes = {}));
	/**
	* Takes an array of columns and an object of string values then converts each string value
	* to its mapped type.
	*
	* @param {{name: String, type: String}[]} columns
	* @param {Object} record
	* @param {Object} options The map of various options that can be applied to the mapper
	* @param {Array} options.skipTypes The array of types that should not be converted
	*
	* @example convertChangeData([{name: 'first_name', type: 'text'}, {name: 'age', type: 'int4'}], {first_name: 'Paul', age:'33'}, {})
	* //=>{ first_name: 'Paul', age: 33 }
	*/
	const convertChangeData = (columns, record, options = {}) => {
		var _a;
		const skipTypes = (_a = options.skipTypes) !== null && _a !== void 0 ? _a : [];
		if (!record) return {};
		return Object.keys(record).reduce((acc, rec_key) => {
			acc[rec_key] = (0, exports.convertColumn)(rec_key, columns, record, skipTypes);
			return acc;
		}, {});
	};
	exports.convertChangeData = convertChangeData;
	/**
	* Converts the value of an individual column.
	*
	* @param {String} columnName The column that you want to convert
	* @param {{name: String, type: String}[]} columns All of the columns
	* @param {Object} record The map of string values
	* @param {Array} skipTypes An array of types that should not be converted
	* @return {object} Useless information
	*
	* @example convertColumn('age', [{name: 'first_name', type: 'text'}, {name: 'age', type: 'int4'}], {first_name: 'Paul', age: '33'}, [])
	* //=> 33
	* @example convertColumn('age', [{name: 'first_name', type: 'text'}, {name: 'age', type: 'int4'}], {first_name: 'Paul', age: '33'}, ['int4'])
	* //=> "33"
	*/
	const convertColumn = (columnName, columns, record, skipTypes) => {
		const column = columns.find((x) => x.name === columnName);
		const colType = column === null || column === void 0 ? void 0 : column.type;
		const value = record[columnName];
		if (colType && !skipTypes.includes(colType)) return (0, exports.convertCell)(colType, value);
		return noop(value);
	};
	exports.convertColumn = convertColumn;
	/**
	* If the value of the cell is `null`, returns null.
	* Otherwise converts the string value to the correct type.
	* @param {String} type A postgres column type
	* @param {String} value The cell value
	*
	* @example convertCell('bool', 't')
	* //=> true
	* @example convertCell('int8', '10')
	* //=> 10
	* @example convertCell('_int4', '{1,2,3,4}')
	* //=> [1,2,3,4]
	*/
	const convertCell = (type, value) => {
		if (type.charAt(0) === "_") {
			const dataType = type.slice(1, type.length);
			return (0, exports.toArray)(value, dataType);
		}
		switch (type) {
			case PostgresTypes.bool: return (0, exports.toBoolean)(value);
			case PostgresTypes.float4:
			case PostgresTypes.float8:
			case PostgresTypes.int2:
			case PostgresTypes.int4:
			case PostgresTypes.int8:
			case PostgresTypes.numeric:
			case PostgresTypes.oid: return (0, exports.toNumber)(value);
			case PostgresTypes.json:
			case PostgresTypes.jsonb: return (0, exports.toJson)(value);
			case PostgresTypes.timestamp: return (0, exports.toTimestampString)(value);
			case PostgresTypes.abstime:
			case PostgresTypes.date:
			case PostgresTypes.daterange:
			case PostgresTypes.int4range:
			case PostgresTypes.int8range:
			case PostgresTypes.money:
			case PostgresTypes.reltime:
			case PostgresTypes.text:
			case PostgresTypes.time:
			case PostgresTypes.timestamptz:
			case PostgresTypes.timetz:
			case PostgresTypes.tsrange:
			case PostgresTypes.tstzrange: return noop(value);
			default: return noop(value);
		}
	};
	exports.convertCell = convertCell;
	const noop = (value) => {
		return value;
	};
	const toBoolean = (value) => {
		switch (value) {
			case "t": return true;
			case "f": return false;
			default: return value;
		}
	};
	exports.toBoolean = toBoolean;
	const toNumber = (value) => {
		if (typeof value === "string") {
			const parsedValue = parseFloat(value);
			if (!Number.isNaN(parsedValue)) return parsedValue;
		}
		return value;
	};
	exports.toNumber = toNumber;
	const toJson = (value) => {
		if (typeof value === "string") try {
			return JSON.parse(value);
		} catch (_a) {
			return value;
		}
		return value;
	};
	exports.toJson = toJson;
	/**
	* Converts a Postgres Array into a native JS array
	*
	* @example toArray('{}', 'int4')
	* //=> []
	* @example toArray('{"[2021-01-01,2021-12-31)","(2021-01-01,2021-12-32]"}', 'daterange')
	* //=> ['[2021-01-01,2021-12-31)', '(2021-01-01,2021-12-32]']
	* @example toArray([1,2,3,4], 'int4')
	* //=> [1,2,3,4]
	*/
	const toArray = (value, type) => {
		if (typeof value !== "string") return value;
		const lastIdx = value.length - 1;
		const closeBrace = value[lastIdx];
		if (value[0] === "{" && closeBrace === "}") {
			let arr;
			const valTrim = value.slice(1, lastIdx);
			try {
				arr = JSON.parse("[" + valTrim + "]");
			} catch (_) {
				arr = valTrim ? valTrim.split(",") : [];
			}
			return arr.map((val) => (0, exports.convertCell)(type, val));
		}
		return value;
	};
	exports.toArray = toArray;
	/**
	* Fixes timestamp to be ISO-8601. Swaps the space between the date and time for a 'T'
	* See https://github.com/supabase/supabase/issues/18
	*
	* @example toTimestampString('2019-09-10 00:00:00')
	* //=> '2019-09-10T00:00:00'
	*/
	const toTimestampString = (value) => {
		if (typeof value === "string") return value.replace(" ", "T");
		return value;
	};
	exports.toTimestampString = toTimestampString;
	const httpEndpointURL = (socketUrl) => {
		const wsUrl = new URL(socketUrl);
		wsUrl.protocol = wsUrl.protocol.replace(/^ws/i, "http");
		wsUrl.pathname = wsUrl.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, "");
		if (wsUrl.pathname === "" || wsUrl.pathname === "/") wsUrl.pathname = "/api/broadcast";
		else wsUrl.pathname = wsUrl.pathname + "/api/broadcast";
		return wsUrl.href;
	};
	exports.httpEndpointURL = httpEndpointURL;
}));
// node_modules/@supabase/phoenix/priv/static/phoenix.cjs.js
var require_phoenix_cjs = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var phoenix_exports = {};
	__export(phoenix_exports, {
		Channel: () => Channel,
		LongPoll: () => LongPoll,
		Presence: () => Presence,
		Push: () => Push,
		Serializer: () => serializer_default,
		Socket: () => Socket,
		Timer: () => Timer
	});
	module.exports = __toCommonJS(phoenix_exports);
	var closure = (value) => {
		if (typeof value === "function") return value;
		else {
			let closure2 = function() {
				return value;
			};
			return closure2;
		}
	};
	var globalSelf = typeof self !== "undefined" ? self : null;
	var phxWindow = typeof window !== "undefined" ? window : null;
	var global = globalSelf || phxWindow || globalThis;
	var DEFAULT_VSN = "2.0.0";
	var DEFAULT_TIMEOUT = 1e4;
	var WS_CLOSE_NORMAL = 1e3;
	var MAX_LONGPOLL_BATCH_SIZE = 100;
	var SOCKET_STATES = (
	/** @type {const} */
	{
		connecting: 0,
		open: 1,
		closing: 2,
		closed: 3
	});
	var CHANNEL_STATES = (
	/** @type {const} */
	{
		closed: "closed",
		errored: "errored",
		joined: "joined",
		joining: "joining",
		leaving: "leaving"
	});
	var CHANNEL_EVENTS = (
	/** @type {const} */
	{
		close: "phx_close",
		error: "phx_error",
		join: "phx_join",
		reply: "phx_reply",
		leave: "phx_leave"
	});
	var TRANSPORTS = (
	/** @type {const} */
	{
		longpoll: "longpoll",
		websocket: "websocket"
	});
	var XHR_STATES = (
	/** @type {const} */
	{ complete: 4 });
	var AUTH_TOKEN_PREFIX = "base64url.bearer.phx.";
	var Push = class {
		/**
		* Initializes the Push
		* @param {Channel} channel - The Channel
		* @param {ChannelEvent} event - The event, for example `"phx_join"`
		* @param {() => Record<string, unknown>} payload - The payload, for example `{user_id: 123}`
		* @param {number} timeout - The push timeout in milliseconds
		*/
		constructor(channel, event, payload, timeout) {
			this.channel = channel;
			this.event = event;
			this.payload = payload || function() {
				return {};
			};
			this.receivedResp = null;
			this.timeout = timeout;
			this.timeoutTimer = null;
			this.recHooks = [];
			this.sent = false;
			this.ref = void 0;
		}
		/**
		*
		* @param {number} timeout
		*/
		resend(timeout) {
			this.timeout = timeout;
			this.reset();
			this.send();
		}
		/**
		*
		*/
		send() {
			if (this.hasReceived("timeout")) return;
			this.startTimeout();
			this.sent = true;
			this.channel.socket.push({
				topic: this.channel.topic,
				event: this.event,
				payload: this.payload(),
				ref: this.ref,
				join_ref: this.channel.joinRef()
			});
		}
		/**
		*
		* @param {string} status
		* @param {(response: any) => void} callback
		*/
		receive(status, callback) {
			if (this.hasReceived(status)) callback(this.receivedResp.response);
			this.recHooks.push({
				status,
				callback
			});
			return this;
		}
		reset() {
			this.cancelRefEvent();
			this.ref = null;
			this.refEvent = null;
			this.receivedResp = null;
			this.sent = false;
		}
		destroy() {
			this.cancelRefEvent();
			this.cancelTimeout();
		}
		/**
		* @private
		*/
		matchReceive({ status, response, _ref }) {
			this.recHooks.filter((h) => h.status === status).forEach((h) => h.callback(response));
		}
		/**
		* @private
		*/
		cancelRefEvent() {
			if (!this.refEvent) return;
			this.channel.off(this.refEvent);
		}
		cancelTimeout() {
			clearTimeout(this.timeoutTimer);
			this.timeoutTimer = null;
		}
		startTimeout() {
			if (this.timeoutTimer) this.cancelTimeout();
			this.ref = this.channel.socket.makeRef();
			this.refEvent = this.channel.replyEventName(this.ref);
			this.channel.on(this.refEvent, (payload) => {
				this.cancelRefEvent();
				this.cancelTimeout();
				this.receivedResp = payload;
				this.matchReceive(payload);
			});
			this.timeoutTimer = setTimeout(() => {
				this.trigger("timeout", {});
			}, this.timeout);
		}
		/**
		* @private
		*/
		hasReceived(status) {
			return this.receivedResp && this.receivedResp.status === status;
		}
		trigger(status, response) {
			this.channel.trigger(this.refEvent, {
				status,
				response
			});
		}
	};
	var Timer = class {
		/**
		* @param {() => void} callback
		* @param {(tries: number) => number} timerCalc
		*/
		constructor(callback, timerCalc) {
			this.callback = callback;
			this.timerCalc = timerCalc;
			this.timer = void 0;
			this.tries = 0;
		}
		reset() {
			this.tries = 0;
			clearTimeout(this.timer);
		}
		/**
		* Cancels any previous scheduleTimeout and schedules callback
		*/
		scheduleTimeout() {
			clearTimeout(this.timer);
			this.timer = setTimeout(() => {
				this.tries = this.tries + 1;
				this.callback();
			}, this.timerCalc(this.tries + 1));
		}
	};
	var Channel = class {
		/**
		* @param {string} topic
		* @param {Params | (() => Params)} params
		* @param {Socket} socket
		*/
		constructor(topic, params, socket) {
			this.state = CHANNEL_STATES.closed;
			this.topic = topic;
			this.params = closure(params || {});
			this.socket = socket;
			this.bindings = [];
			this.bindingRef = 0;
			this.timeout = this.socket.timeout;
			this.joinedOnce = false;
			this.joinPush = new Push(this, CHANNEL_EVENTS.join, this.params, this.timeout);
			this.pushBuffer = [];
			this.stateChangeRefs = [];
			this.rejoinTimer = new Timer(() => {
				if (this.socket.isConnected()) this.rejoin();
			}, this.socket.rejoinAfterMs);
			this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset()));
			this.stateChangeRefs.push(this.socket.onOpen(() => {
				this.rejoinTimer.reset();
				if (this.isErrored()) this.rejoin();
			}));
			this.joinPush.receive("ok", () => {
				this.state = CHANNEL_STATES.joined;
				this.rejoinTimer.reset();
				this.pushBuffer.forEach((pushEvent) => pushEvent.send());
				this.pushBuffer = [];
			});
			this.joinPush.receive("error", (reason) => {
				this.state = CHANNEL_STATES.errored;
				if (this.socket.hasLogger()) this.socket.log("channel", `error ${this.topic}`, reason);
				if (this.socket.isConnected()) this.rejoinTimer.scheduleTimeout();
			});
			this.onClose(() => {
				this.rejoinTimer.reset();
				if (this.socket.hasLogger()) this.socket.log("channel", `close ${this.topic}`);
				this.state = CHANNEL_STATES.closed;
				this.socket.remove(this);
			});
			this.onError((reason) => {
				if (this.socket.hasLogger()) this.socket.log("channel", `error ${this.topic}`, reason);
				if (this.isJoining()) this.joinPush.reset();
				this.state = CHANNEL_STATES.errored;
				if (this.socket.isConnected()) this.rejoinTimer.scheduleTimeout();
			});
			this.joinPush.receive("timeout", () => {
				if (this.socket.hasLogger()) this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout);
				new Push(this, CHANNEL_EVENTS.leave, closure({}), this.timeout).send();
				this.state = CHANNEL_STATES.errored;
				this.joinPush.reset();
				if (this.socket.isConnected()) this.rejoinTimer.scheduleTimeout();
			});
			this.on(CHANNEL_EVENTS.reply, (payload, ref) => {
				this.trigger(this.replyEventName(ref), payload);
			});
		}
		/**
		* Join the channel
		* @param {number} timeout
		* @returns {Push}
		*/
		join(timeout = this.timeout) {
			if (this.joinedOnce) throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");
			else {
				this.timeout = timeout;
				this.joinedOnce = true;
				this.rejoin();
				return this.joinPush;
			}
		}
		/**
		* Teardown the channel.
		*
		* Destroys and stops related timers.
		*/
		teardown() {
			this.pushBuffer.forEach((push) => push.destroy());
			this.pushBuffer = [];
			this.rejoinTimer.reset();
			this.joinPush.destroy();
			this.state = CHANNEL_STATES.closed;
			this.bindings = [];
		}
		/**
		* Hook into channel close
		* @param {ChannelBindingCallback} callback
		*/
		onClose(callback) {
			this.on(CHANNEL_EVENTS.close, callback);
		}
		/**
		* Hook into channel errors
		* @param {ChannelOnErrorCallback} callback
		* @return {number}
		*/
		onError(callback) {
			return this.on(CHANNEL_EVENTS.error, (reason) => callback(reason));
		}
		/**
		* Subscribes on channel events
		*
		* Subscription returns a ref counter, which can be used later to
		* unsubscribe the exact event listener
		*
		* @example
		* const ref1 = channel.on("event", do_stuff)
		* const ref2 = channel.on("event", do_other_stuff)
		* channel.off("event", ref1)
		* // Since unsubscription, do_stuff won't fire,
		* // while do_other_stuff will keep firing on the "event"
		*
		* @param {string} event
		* @param {ChannelBindingCallback} callback
		* @returns {number} ref
		*/
		on(event, callback) {
			let ref = this.bindingRef++;
			this.bindings.push({
				event,
				ref,
				callback
			});
			return ref;
		}
		/**
		* Unsubscribes off of channel events
		*
		* Use the ref returned from a channel.on() to unsubscribe one
		* handler, or pass nothing for the ref to unsubscribe all
		* handlers for the given event.
		*
		* @example
		* // Unsubscribe the do_stuff handler
		* const ref1 = channel.on("event", do_stuff)
		* channel.off("event", ref1)
		*
		* // Unsubscribe all handlers from event
		* channel.off("event")
		*
		* @param {string} event
		* @param {number} [ref]
		*/
		off(event, ref) {
			this.bindings = this.bindings.filter((bind) => {
				return !(bind.event === event && (typeof ref === "undefined" || ref === bind.ref));
			});
		}
		/**
		* @private
		*/
		canPush() {
			return this.socket.isConnected() && this.isJoined();
		}
		/**
		* Sends a message `event` to phoenix with the payload `payload`.
		* Phoenix receives this in the `handle_in(event, payload, socket)`
		* function. if phoenix replies or it times out (default 10000ms),
		* then optionally the reply can be received.
		*
		* @example
		* channel.push("event")
		*   .receive("ok", payload => console.log("phoenix replied:", payload))
		*   .receive("error", err => console.log("phoenix errored", err))
		*   .receive("timeout", () => console.log("timed out pushing"))
		* @param {string} event
		* @param {Object} payload
		* @param {number} [timeout]
		* @returns {Push}
		*/
		push(event, payload, timeout = this.timeout) {
			payload = payload || {};
			if (!this.joinedOnce) throw new Error(`tried to push '${event}' to '${this.topic}' before joining. Use channel.join() before pushing events`);
			let pushEvent = new Push(this, event, function() {
				return payload;
			}, timeout);
			if (this.canPush()) pushEvent.send();
			else {
				pushEvent.startTimeout();
				this.pushBuffer.push(pushEvent);
			}
			return pushEvent;
		}
		/** Leaves the channel
		*
		* Unsubscribes from server events, and
		* instructs channel to terminate on server
		*
		* Triggers onClose() hooks
		*
		* To receive leave acknowledgements, use the `receive`
		* hook to bind to the server ack, ie:
		*
		* @example
		* channel.leave().receive("ok", () => alert("left!") )
		*
		* @param {number} timeout
		* @returns {Push}
		*/
		leave(timeout = this.timeout) {
			this.rejoinTimer.reset();
			this.joinPush.cancelTimeout();
			this.state = CHANNEL_STATES.leaving;
			let onClose = () => {
				if (this.socket.hasLogger()) this.socket.log("channel", `leave ${this.topic}`);
				this.trigger(CHANNEL_EVENTS.close, "leave");
			};
			let leavePush = new Push(this, CHANNEL_EVENTS.leave, closure({}), timeout);
			leavePush.receive("ok", () => onClose()).receive("timeout", () => onClose());
			leavePush.send();
			if (!this.canPush()) leavePush.trigger("ok", {});
			return leavePush;
		}
		/**
		* Overridable message hook
		*
		* Receives all events for specialized message handling
		* before dispatching to the channel callbacks.
		*
		* Must return the payload, modified or unmodified
		* @type{ChannelOnMessage}
		*/
		onMessage(_event, payload, _ref) {
			return payload;
		}
		/**
		* Overridable filter hook
		*
		* If this function returns `true`, `binding`'s callback will be called.
		*
		* @type{ChannelFilterBindings}
		*/
		filterBindings(_binding, _payload, _ref) {
			return true;
		}
		isMember(topic, event, payload, joinRef) {
			if (this.topic !== topic) return false;
			if (joinRef && joinRef !== this.joinRef()) {
				if (this.socket.hasLogger()) this.socket.log("channel", "dropping outdated message", {
					topic,
					event,
					payload,
					joinRef
				});
				return false;
			} else return true;
		}
		joinRef() {
			return this.joinPush.ref;
		}
		/**
		* @private
		*/
		rejoin(timeout = this.timeout) {
			if (this.isLeaving()) return;
			this.socket.leaveOpenTopic(this.topic);
			this.state = CHANNEL_STATES.joining;
			this.joinPush.resend(timeout);
		}
		/**
		* @param {string} event
		* @param {unknown} [payload]
		* @param {?string} [ref]
		* @param {?string} [joinRef]
		*/
		trigger(event, payload, ref, joinRef) {
			let handledPayload = this.onMessage(event, payload, ref, joinRef);
			if (payload && !handledPayload) throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");
			let eventBindings = this.bindings.filter((bind) => bind.event === event && this.filterBindings(bind, payload, ref));
			for (let i = 0; i < eventBindings.length; i++) eventBindings[i].callback(handledPayload, ref, joinRef || this.joinRef());
		}
		/**
		* @param {string} ref
		*/
		replyEventName(ref) {
			return `chan_reply_${ref}`;
		}
		isClosed() {
			return this.state === CHANNEL_STATES.closed;
		}
		isErrored() {
			return this.state === CHANNEL_STATES.errored;
		}
		isJoined() {
			return this.state === CHANNEL_STATES.joined;
		}
		isJoining() {
			return this.state === CHANNEL_STATES.joining;
		}
		isLeaving() {
			return this.state === CHANNEL_STATES.leaving;
		}
	};
	var Ajax = class {
		static request(method, endPoint, headers, body, timeout, ontimeout, callback) {
			if (global.XDomainRequest) {
				let req = new global.XDomainRequest();
				return this.xdomainRequest(req, method, endPoint, body, timeout, ontimeout, callback);
			} else if (global.XMLHttpRequest) {
				let req = new global.XMLHttpRequest();
				return this.xhrRequest(req, method, endPoint, headers, body, timeout, ontimeout, callback);
			} else if (global.fetch && global.AbortController) return this.fetchRequest(method, endPoint, headers, body, timeout, ontimeout, callback);
			else throw new Error("No suitable XMLHttpRequest implementation found");
		}
		static fetchRequest(method, endPoint, headers, body, timeout, ontimeout, callback) {
			let options = {
				method,
				headers,
				body
			};
			let controller = null;
			if (timeout) {
				controller = new AbortController();
				setTimeout(() => controller.abort(), timeout);
				options.signal = controller.signal;
			}
			global.fetch(endPoint, options).then((response) => response.text()).then((data) => this.parseJSON(data)).then((data) => callback && callback(data)).catch((err) => {
				if (err.name === "AbortError" && ontimeout) ontimeout();
				else callback && callback(null);
			});
			return controller;
		}
		static xdomainRequest(req, method, endPoint, body, timeout, ontimeout, callback) {
			req.timeout = timeout;
			req.open(method, endPoint);
			req.onload = () => {
				let response = this.parseJSON(req.responseText);
				callback && callback(response);
			};
			if (ontimeout) req.ontimeout = ontimeout;
			req.onprogress = () => {};
			req.send(body);
			return req;
		}
		static xhrRequest(req, method, endPoint, headers, body, timeout, ontimeout, callback) {
			req.open(method, endPoint, true);
			req.timeout = timeout;
			for (let [key, value] of Object.entries(headers)) req.setRequestHeader(key, value);
			req.onerror = () => callback && callback(null);
			req.onreadystatechange = () => {
				if (req.readyState === XHR_STATES.complete && callback) callback(this.parseJSON(req.responseText));
			};
			if (ontimeout) req.ontimeout = ontimeout;
			req.send(body);
			return req;
		}
		static parseJSON(resp) {
			if (!resp || resp === "") return null;
			try {
				return JSON.parse(resp);
			} catch {
				console && console.log("failed to parse JSON response", resp);
				return null;
			}
		}
		static serialize(obj, parentKey) {
			let queryStr = [];
			for (var key in obj) {
				if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
				let paramKey = parentKey ? `${parentKey}[${key}]` : key;
				let paramVal = obj[key];
				if (typeof paramVal === "object") queryStr.push(this.serialize(paramVal, paramKey));
				else queryStr.push(encodeURIComponent(paramKey) + "=" + encodeURIComponent(paramVal));
			}
			return queryStr.join("&");
		}
		static appendParams(url, params) {
			if (Object.keys(params).length === 0) return url;
			return `${url}${url.match(/\?/) ? "&" : "?"}${this.serialize(params)}`;
		}
	};
	var arrayBufferToBase64 = (buffer) => {
		let binary = "";
		let bytes = new Uint8Array(buffer);
		let len = bytes.byteLength;
		for (let i = 0; i < len; i++) binary += String.fromCharCode(bytes[i]);
		return btoa(binary);
	};
	var LongPoll = class {
		constructor(endPoint, protocols) {
			if (protocols && protocols.length === 2 && protocols[1].startsWith(AUTH_TOKEN_PREFIX)) this.authToken = atob(protocols[1].slice(AUTH_TOKEN_PREFIX.length));
			this.endPoint = null;
			this.token = null;
			this.skipHeartbeat = true;
			this.reqs = /* @__PURE__ */ new Set();
			this.awaitingBatchAck = false;
			this.currentBatch = null;
			this.currentBatchTimer = null;
			this.batchBuffer = [];
			this.onopen = function() {};
			this.onerror = function() {};
			this.onmessage = function() {};
			this.onclose = function() {};
			this.pollEndpoint = this.normalizeEndpoint(endPoint);
			this.readyState = SOCKET_STATES.connecting;
			setTimeout(() => this.poll(), 0);
		}
		normalizeEndpoint(endPoint) {
			return endPoint.replace("ws://", "http://").replace("wss://", "https://").replace(new RegExp("(.*)/" + TRANSPORTS.websocket), "$1/" + TRANSPORTS.longpoll);
		}
		endpointURL() {
			return Ajax.appendParams(this.pollEndpoint, { token: this.token });
		}
		closeAndRetry(code, reason, wasClean) {
			this.close(code, reason, wasClean);
			this.readyState = SOCKET_STATES.connecting;
		}
		ontimeout() {
			this.onerror("timeout");
			this.closeAndRetry(1005, "timeout", false);
		}
		isActive() {
			return this.readyState === SOCKET_STATES.open || this.readyState === SOCKET_STATES.connecting;
		}
		poll() {
			const headers = { "Accept": "application/json" };
			if (this.authToken) headers["X-Phoenix-AuthToken"] = this.authToken;
			this.ajax("GET", headers, null, () => this.ontimeout(), (resp) => {
				if (resp) {
					var { status, token, messages } = resp;
					if (status === 410 && this.token !== null) {
						this.onerror(410);
						this.closeAndRetry(3410, "session_gone", false);
						return;
					}
					this.token = token;
				} else status = 0;
				switch (status) {
					case 200:
						messages.forEach((msg) => {
							setTimeout(() => this.onmessage({ data: msg }), 0);
						});
						this.poll();
						break;
					case 204:
						this.poll();
						break;
					case 410:
						this.readyState = SOCKET_STATES.open;
						this.onopen({});
						this.poll();
						break;
					case 403:
						this.onerror(403);
						this.close(1008, "forbidden", false);
						break;
					case 0:
					case 500:
						this.onerror(500);
						this.closeAndRetry(1011, "internal server error", 500);
						break;
					default: throw new Error(`unhandled poll status ${status}`);
				}
			});
		}
		send(body) {
			if (typeof body !== "string") body = arrayBufferToBase64(body);
			if (this.currentBatch) this.currentBatch.push(body);
			else if (this.awaitingBatchAck) this.batchBuffer.push(body);
			else {
				this.currentBatch = [body];
				this.currentBatchTimer = setTimeout(() => {
					this.batchSend(this.currentBatch);
					this.currentBatch = null;
				}, 0);
			}
		}
		batchSend(messages, offset = 0) {
			this.awaitingBatchAck = true;
			const next = offset + MAX_LONGPOLL_BATCH_SIZE;
			const batch = messages.slice(offset, next);
			this.ajax("POST", { "Content-Type": "application/x-ndjson" }, batch.join("\n"), () => this.onerror("timeout"), (resp) => {
				if (!resp || resp.status !== 200) {
					this.awaitingBatchAck = false;
					this.onerror(resp && resp.status);
					this.closeAndRetry(1011, "internal server error", false);
				} else if (next < messages.length) this.batchSend(messages, next);
				else if (this.batchBuffer.length > 0) {
					this.batchSend(this.batchBuffer);
					this.batchBuffer = [];
				} else this.awaitingBatchAck = false;
			});
		}
		close(code, reason, wasClean) {
			for (let req of this.reqs) req.abort();
			this.readyState = SOCKET_STATES.closed;
			let opts = Object.assign({
				code: 1e3,
				reason: void 0,
				wasClean: true
			}, {
				code,
				reason,
				wasClean
			});
			this.batchBuffer = [];
			clearTimeout(this.currentBatchTimer);
			this.currentBatchTimer = null;
			if (typeof CloseEvent !== "undefined") this.onclose(new CloseEvent("close", opts));
			else this.onclose(opts);
		}
		ajax(method, headers, body, onCallerTimeout, callback) {
			let req;
			let ontimeout = () => {
				this.reqs.delete(req);
				onCallerTimeout();
			};
			req = Ajax.request(method, this.endpointURL(), headers, body, this.timeout, ontimeout, (resp) => {
				this.reqs.delete(req);
				if (this.isActive()) callback(resp);
			});
			this.reqs.add(req);
		}
	};
	var Presence = class _Presence {
		/**
		* Initializes the Presence
		* @param {Channel} channel - The Channel
		* @param {PresenceOptions} [opts] - The options, for example `{events: {state: "state", diff: "diff"}}`
		*/
		constructor(channel, opts = {}) {
			let events = opts.events || {
				state: "presence_state",
				diff: "presence_diff"
			};
			this.state = /* @__PURE__ */ Object.create(null);
			this.pendingDiffs = [];
			this.channel = channel;
			this.joinRef = null;
			this.caller = {
				onJoin: function() {},
				onLeave: function() {},
				onSync: function() {}
			};
			this.channel.on(events.state, (newState) => {
				let { onJoin, onLeave, onSync } = this.caller;
				this.joinRef = this.channel.joinRef();
				this.state = _Presence.syncState(this.state, newState, onJoin, onLeave);
				this.pendingDiffs.forEach((diff) => {
					this.state = _Presence.syncDiff(this.state, diff, onJoin, onLeave);
				});
				this.pendingDiffs = [];
				onSync();
			});
			this.channel.on(events.diff, (diff) => {
				let { onJoin, onLeave, onSync } = this.caller;
				if (this.inPendingSyncState()) this.pendingDiffs.push(diff);
				else {
					this.state = _Presence.syncDiff(this.state, diff, onJoin, onLeave);
					onSync();
				}
			});
		}
		/**
		* @param {PresenceOnJoin} callback
		*/
		onJoin(callback) {
			this.caller.onJoin = callback;
		}
		/**
		* @param {PresenceOnLeave} callback
		*/
		onLeave(callback) {
			this.caller.onLeave = callback;
		}
		/**
		* @param {PresenceOnSync} callback
		*/
		onSync(callback) {
			this.caller.onSync = callback;
		}
		/**
		* Returns the array of presences, with selected metadata.
		*
		* @template [T=PresenceState]
		* @param {((key: string, obj: PresenceState) => T)} [by]
		*
		* @returns {T[]}
		*/
		list(by) {
			return _Presence.list(this.state, by);
		}
		inPendingSyncState() {
			return !this.joinRef || this.joinRef !== this.channel.joinRef();
		}
		/**
		* Used to sync the list of presences on the server
		* with the client's state. An optional `onJoin` and `onLeave` callback can
		* be provided to react to changes in the client's local presences across
		* disconnects and reconnects with the server.
		*
		* @param {Record<string, PresenceState>} currentState
		* @param {Record<string, PresenceState>} newState
		* @param {PresenceOnJoin} onJoin
		* @param {PresenceOnLeave} onLeave
		*
		* @returns {Record<string, PresenceState>}
		*/
		static syncState(currentState, newState, onJoin, onLeave) {
			let state = this.toNullProtoObj(this.clone(currentState));
			newState = this.toNullProtoObj(newState);
			let joins = /* @__PURE__ */ Object.create(null);
			let leaves = /* @__PURE__ */ Object.create(null);
			this.map(state, (key, presence) => {
				if (!newState[key]) leaves[key] = presence;
			});
			this.map(newState, (key, newPresence) => {
				let currentPresence = state[key];
				if (currentPresence) {
					let newRefs = newPresence.metas.map((m) => m.phx_ref);
					let curRefs = currentPresence.metas.map((m) => m.phx_ref);
					let joinedMetas = newPresence.metas.filter((m) => curRefs.indexOf(m.phx_ref) < 0);
					let leftMetas = currentPresence.metas.filter((m) => newRefs.indexOf(m.phx_ref) < 0);
					if (joinedMetas.length > 0) {
						joins[key] = newPresence;
						joins[key].metas = joinedMetas;
					}
					if (leftMetas.length > 0) {
						leaves[key] = this.clone(currentPresence);
						leaves[key].metas = leftMetas;
					}
				} else joins[key] = newPresence;
			});
			return this.syncDiff(state, {
				joins,
				leaves
			}, onJoin, onLeave);
		}
		/**
		*
		* Used to sync a diff of presence join and leave
		* events from the server, as they happen. Like `syncState`, `syncDiff`
		* accepts optional `onJoin` and `onLeave` callbacks to react to a user
		* joining or leaving from a device.
		*
		* @param {Record<string, PresenceState>} state
		* @param {PresenceDiff} diff
		* @param {PresenceOnJoin} onJoin
		* @param {PresenceOnLeave} onLeave
		*
		* @returns {Record<string, PresenceState>}
		*/
		static syncDiff(state, diff, onJoin, onLeave) {
			state = this.toNullProtoObj(state);
			let { joins, leaves } = this.clone(diff);
			if (!onJoin) onJoin = function() {};
			if (!onLeave) onLeave = function() {};
			this.map(joins, (key, newPresence) => {
				let currentPresence = state[key];
				state[key] = this.clone(newPresence);
				if (currentPresence) {
					let joinedRefs = state[key].metas.map((m) => m.phx_ref);
					let curMetas = currentPresence.metas.filter((m) => joinedRefs.indexOf(m.phx_ref) < 0);
					state[key].metas.unshift(...curMetas);
				}
				onJoin(key, currentPresence, newPresence);
			});
			this.map(leaves, (key, leftPresence) => {
				let currentPresence = state[key];
				if (!currentPresence) return;
				let refsToRemove = leftPresence.metas.map((m) => m.phx_ref);
				currentPresence.metas = currentPresence.metas.filter((p) => {
					return refsToRemove.indexOf(p.phx_ref) < 0;
				});
				onLeave(key, currentPresence, leftPresence);
				if (currentPresence.metas.length === 0) delete state[key];
			});
			return state;
		}
		/**
		* Returns the array of presences, with selected metadata.
		*
		* @template [T=PresenceState]
		* @param {Record<string, PresenceState>} presences
		* @param {((key: string, obj: PresenceState) => T)} [chooser]
		*
		* @returns {T[]}
		*/
		static list(presences, chooser) {
			if (!chooser) chooser = function(key, pres) {
				return pres;
			};
			return this.map(presences, (key, presence) => {
				return chooser(key, presence);
			});
		}
		/**
		* @template T
		* @param {Record<string, PresenceState>} obj
		* @param {(key: string, obj: PresenceState) => T} func
		*/
		static map(obj, func) {
			return Object.getOwnPropertyNames(obj).map((key) => func(key, obj[key]));
		}
		static toNullProtoObj(obj) {
			if (Object.getPrototypeOf(obj) === null) return obj;
			let cleaned = /* @__PURE__ */ Object.create(null);
			Object.getOwnPropertyNames(obj).forEach((key) => {
				cleaned[key] = obj[key];
			});
			return cleaned;
		}
		/**
		* @template T
		* @param {T} obj
		* @returns {T}
		*/
		static clone(obj) {
			return JSON.parse(JSON.stringify(obj));
		}
	};
	var serializer_default = {
		HEADER_LENGTH: 1,
		META_LENGTH: 4,
		KINDS: {
			push: 0,
			reply: 1,
			broadcast: 2
		},
		/**
		* @template T
		* @param {Message<Record<string, any>>} msg
		* @param {(msg: ArrayBuffer | string) => T} callback
		* @returns {T}
		*/
		encode(msg, callback) {
			if (msg.payload.constructor === ArrayBuffer) return callback(this.binaryEncode(msg));
			else {
				let payload = [
					msg.join_ref,
					msg.ref,
					msg.topic,
					msg.event,
					msg.payload
				];
				return callback(JSON.stringify(payload));
			}
		},
		/**
		* @template T
		* @param {ArrayBuffer | string} rawPayload
		* @param {(msg: Message<unknown>) => T} callback
		* @returns {T}
		*/
		decode(rawPayload, callback) {
			if (rawPayload.constructor === ArrayBuffer) return callback(this.binaryDecode(rawPayload));
			else {
				let [join_ref, ref, topic, event, payload] = JSON.parse(rawPayload);
				return callback({
					join_ref,
					ref,
					topic,
					event,
					payload
				});
			}
		},
		/** @private */
		binaryEncode(message) {
			let { join_ref, ref, event, topic, payload } = message;
			let encoder = new TextEncoder();
			let joinRefBytes = encoder.encode(join_ref);
			let refBytes = encoder.encode(ref);
			let topicBytes = encoder.encode(topic);
			let eventBytes = encoder.encode(event);
			this.assertFieldSize(joinRefBytes.byteLength, "join_ref");
			this.assertFieldSize(refBytes.byteLength, "ref");
			this.assertFieldSize(topicBytes.byteLength, "topic");
			this.assertFieldSize(eventBytes.byteLength, "event");
			let metaLength = this.META_LENGTH + joinRefBytes.byteLength + refBytes.byteLength + topicBytes.byteLength + eventBytes.byteLength;
			let header = new ArrayBuffer(this.HEADER_LENGTH + metaLength);
			let headerBytes = new Uint8Array(header);
			let view = new DataView(header);
			let offset = 0;
			view.setUint8(offset++, this.KINDS.push);
			view.setUint8(offset++, joinRefBytes.byteLength);
			view.setUint8(offset++, refBytes.byteLength);
			view.setUint8(offset++, topicBytes.byteLength);
			view.setUint8(offset++, eventBytes.byteLength);
			headerBytes.set(joinRefBytes, offset);
			offset += joinRefBytes.byteLength;
			headerBytes.set(refBytes, offset);
			offset += refBytes.byteLength;
			headerBytes.set(topicBytes, offset);
			offset += topicBytes.byteLength;
			headerBytes.set(eventBytes, offset);
			offset += eventBytes.byteLength;
			var combined = new Uint8Array(header.byteLength + payload.byteLength);
			combined.set(headerBytes, 0);
			combined.set(new Uint8Array(payload), header.byteLength);
			return combined.buffer;
		},
		assertFieldSize(size, name) {
			if (size > 255) throw new Error(`unable to convert ${name} to binary: must be less than or equal to 255 bytes, but is ${size} bytes`);
		},
		/**
		* @private
		*/
		binaryDecode(buffer) {
			let view = new DataView(buffer);
			let kind = view.getUint8(0);
			let decoder = new TextDecoder();
			switch (kind) {
				case this.KINDS.push: return this.decodePush(buffer, view, decoder);
				case this.KINDS.reply: return this.decodeReply(buffer, view, decoder);
				case this.KINDS.broadcast: return this.decodeBroadcast(buffer, view, decoder);
			}
		},
		/** @private */
		decodePush(buffer, view, decoder) {
			let joinRefSize = view.getUint8(1);
			let topicSize = view.getUint8(2);
			let eventSize = view.getUint8(3);
			let offset = this.HEADER_LENGTH + this.META_LENGTH - 1;
			let joinRef = decoder.decode(buffer.slice(offset, offset + joinRefSize));
			offset = offset + joinRefSize;
			let topic = decoder.decode(buffer.slice(offset, offset + topicSize));
			offset = offset + topicSize;
			let event = decoder.decode(buffer.slice(offset, offset + eventSize));
			offset = offset + eventSize;
			return {
				join_ref: joinRef,
				ref: null,
				topic,
				event,
				payload: buffer.slice(offset, buffer.byteLength)
			};
		},
		/** @private */
		decodeReply(buffer, view, decoder) {
			let joinRefSize = view.getUint8(1);
			let refSize = view.getUint8(2);
			let topicSize = view.getUint8(3);
			let eventSize = view.getUint8(4);
			let offset = this.HEADER_LENGTH + this.META_LENGTH;
			let joinRef = decoder.decode(buffer.slice(offset, offset + joinRefSize));
			offset = offset + joinRefSize;
			let ref = decoder.decode(buffer.slice(offset, offset + refSize));
			offset = offset + refSize;
			let topic = decoder.decode(buffer.slice(offset, offset + topicSize));
			offset = offset + topicSize;
			let event = decoder.decode(buffer.slice(offset, offset + eventSize));
			offset = offset + eventSize;
			let payload = {
				status: event,
				response: buffer.slice(offset, buffer.byteLength)
			};
			return {
				join_ref: joinRef,
				ref,
				topic,
				event: CHANNEL_EVENTS.reply,
				payload
			};
		},
		/** @private */
		decodeBroadcast(buffer, view, decoder) {
			let topicSize = view.getUint8(1);
			let eventSize = view.getUint8(2);
			let offset = this.HEADER_LENGTH + 2;
			let topic = decoder.decode(buffer.slice(offset, offset + topicSize));
			offset = offset + topicSize;
			let event = decoder.decode(buffer.slice(offset, offset + eventSize));
			offset = offset + eventSize;
			return {
				join_ref: null,
				ref: null,
				topic,
				event,
				payload: buffer.slice(offset, buffer.byteLength)
			};
		}
	};
	var Socket = class {
		/** Initializes the Socket *
		*
		* For IE8 support use an ES5-shim (https://github.com/es-shims/es5-shim)
		*
		* @constructor
		* @param {string} endPoint - The string WebSocket endpoint, ie, `"ws://example.com/socket"`,
		*                                               `"wss://example.com"`
		*                                               `"/socket"` (inherited host & protocol)
		* @param {SocketOptions} [opts] - Optional configuration
		*/
		constructor(endPoint, opts = {}) {
			this.stateChangeCallbacks = {
				open: [],
				close: [],
				error: [],
				message: []
			};
			this.channels = [];
			this.sendBuffer = [];
			this.ref = 0;
			this.fallbackRef = null;
			this.timeout = opts.timeout || DEFAULT_TIMEOUT;
			this.transport = opts.transport || global.WebSocket || LongPoll;
			this.conn = void 0;
			this.primaryPassedHealthCheck = false;
			this.longPollFallbackMs = opts.longPollFallbackMs;
			this.fallbackTimer = null;
			let envSessionStorage = null;
			try {
				envSessionStorage = global && global.sessionStorage;
			} catch {}
			this.sessionStore = opts.sessionStorage || envSessionStorage;
			this.establishedConnections = 0;
			this.defaultEncoder = serializer_default.encode.bind(serializer_default);
			this.defaultDecoder = serializer_default.decode.bind(serializer_default);
			this.closeWasClean = true;
			this.disconnecting = false;
			this.binaryType = opts.binaryType || "arraybuffer";
			this.connectClock = 1;
			this.pageHidden = false;
			this.encode = void 0;
			this.decode = void 0;
			if (this.transport !== LongPoll) {
				this.encode = opts.encode || this.defaultEncoder;
				this.decode = opts.decode || this.defaultDecoder;
			} else {
				this.encode = this.defaultEncoder;
				this.decode = this.defaultDecoder;
			}
			let awaitingConnectionOnPageShow = null;
			if (phxWindow && phxWindow.addEventListener) {
				phxWindow.addEventListener("pagehide", (_e) => {
					if (this.conn) {
						this.disconnect();
						awaitingConnectionOnPageShow = this.connectClock;
					}
				});
				phxWindow.addEventListener("pageshow", (_e) => {
					if (awaitingConnectionOnPageShow === this.connectClock) {
						awaitingConnectionOnPageShow = null;
						this.connect();
					}
				});
				phxWindow.addEventListener("visibilitychange", () => {
					if (document.visibilityState === "hidden") this.pageHidden = true;
					else {
						this.pageHidden = false;
						if (!this.isConnected() && !this.closeWasClean) this.teardown(() => this.connect());
					}
				});
			}
			this.heartbeatIntervalMs = opts.heartbeatIntervalMs || 3e4;
			this.autoSendHeartbeat = opts.autoSendHeartbeat ?? true;
			this.heartbeatCallback = opts.heartbeatCallback ?? (() => {});
			this.rejoinAfterMs = (tries) => {
				if (opts.rejoinAfterMs) return opts.rejoinAfterMs(tries);
				else return [
					1e3,
					2e3,
					5e3
				][tries - 1] || 1e4;
			};
			this.reconnectAfterMs = (tries) => {
				if (opts.reconnectAfterMs) return opts.reconnectAfterMs(tries);
				else return [
					10,
					50,
					100,
					150,
					200,
					250,
					500,
					1e3,
					2e3
				][tries - 1] || 5e3;
			};
			this.logger = opts.logger || null;
			if (!this.logger && opts.debug) this.logger = (kind, msg, data) => {
				console.log(`${kind}: ${msg}`, data);
			};
			this.longpollerTimeout = opts.longpollerTimeout || 2e4;
			this.params = closure(opts.params || {});
			this.endPoint = `${endPoint}/${TRANSPORTS.websocket}`;
			this.vsn = opts.vsn || DEFAULT_VSN;
			this.heartbeatTimeoutTimer = null;
			this.heartbeatTimer = null;
			this.heartbeatSentAt = null;
			this.pendingHeartbeatRef = null;
			this.reconnectTimer = new Timer(() => {
				if (this.pageHidden) {
					this.log("Not reconnecting as page is hidden!");
					this.teardown();
					return;
				}
				this.teardown(async () => {
					if (opts.beforeReconnect) await opts.beforeReconnect();
					this.connect();
				});
			}, this.reconnectAfterMs);
			this.authToken = opts.authToken && closure(opts.authToken);
		}
		/**
		* Returns the LongPoll transport reference
		*/
		getLongPollTransport() {
			return LongPoll;
		}
		/**
		* Disconnects and replaces the active transport
		*
		* @param {SocketTransport} newTransport - The new transport class to instantiate
		*
		*/
		replaceTransport(newTransport) {
			this.connectClock++;
			this.closeWasClean = true;
			clearTimeout(this.fallbackTimer);
			this.reconnectTimer.reset();
			if (this.conn) {
				this.conn.close();
				this.conn = null;
			}
			this.transport = newTransport;
		}
		/**
		* Returns the socket protocol
		*
		* @returns {"wss" | "ws"}
		*/
		protocol() {
			return location.protocol.match(/^https/) ? "wss" : "ws";
		}
		/**
		* The fully qualified socket url
		*
		* @returns {string}
		*/
		endPointURL() {
			let uri = Ajax.appendParams(Ajax.appendParams(this.endPoint, this.params()), { vsn: this.vsn });
			if (uri.charAt(0) !== "/") return uri;
			if (uri.charAt(1) === "/") return `${this.protocol()}:${uri}`;
			return `${this.protocol()}://${location.host}${uri}`;
		}
		/**
		* Disconnects the socket
		*
		* See https://developer.mozilla.org/en-US/docs/Web/API/CloseEvent#Status_codes for valid status codes.
		*
		* @param {() => void} [callback] - Optional callback which is called after socket is disconnected.
		* @param {number} [code] - A status code for disconnection (Optional).
		* @param {string} [reason] - A textual description of the reason to disconnect. (Optional)
		*/
		disconnect(callback, code, reason) {
			this.connectClock++;
			this.disconnecting = true;
			this.closeWasClean = true;
			clearTimeout(this.fallbackTimer);
			this.reconnectTimer.reset();
			this.teardown(() => {
				this.disconnecting = false;
				callback && callback();
			}, code, reason);
		}
		/**
		* @param {Params} [params] - [DEPRECATED] The params to send when connecting, for example `{user_id: userToken}`
		*
		* Passing params to connect is deprecated; pass them in the Socket constructor instead:
		* `new Socket("/socket", {params: {user_id: userToken}})`.
		*/
		connect(params) {
			if (params) {
				console && console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor");
				this.params = closure(params);
			}
			if (this.conn && !this.disconnecting) return;
			if (this.longPollFallbackMs && this.transport !== LongPoll) this.connectWithFallback(LongPoll, this.longPollFallbackMs);
			else this.transportConnect();
		}
		/**
		* Logs the message. Override `this.logger` for specialized logging. noops by default
		* @param {string} kind
		* @param {string} msg
		* @param {Object} data
		*/
		log(kind, msg, data) {
			this.logger && this.logger(kind, msg, data);
		}
		/**
		* Returns true if a logger has been set on this socket.
		*/
		hasLogger() {
			return this.logger !== null;
		}
		/**
		* Registers callbacks for connection open events
		*
		* @example socket.onOpen(function(){ console.info("the socket was opened") })
		*
		* @param {SocketOnOpen} callback
		*/
		onOpen(callback) {
			let ref = this.makeRef();
			this.stateChangeCallbacks.open.push([ref, callback]);
			return ref;
		}
		/**
		* Registers callbacks for connection close events
		* @param {SocketOnClose} callback
		* @returns {string}
		*/
		onClose(callback) {
			let ref = this.makeRef();
			this.stateChangeCallbacks.close.push([ref, callback]);
			return ref;
		}
		/**
		* Registers callbacks for connection error events
		*
		* @example socket.onError(function(error){ alert("An error occurred") })
		*
		* @param {SocketOnError} callback
		* @returns {string}
		*/
		onError(callback) {
			let ref = this.makeRef();
			this.stateChangeCallbacks.error.push([ref, callback]);
			return ref;
		}
		/**
		* Registers callbacks for connection message events
		* @param {SocketOnMessage} callback
		* @returns {string}
		*/
		onMessage(callback) {
			let ref = this.makeRef();
			this.stateChangeCallbacks.message.push([ref, callback]);
			return ref;
		}
		/**
		* Sets a callback that receives lifecycle events for internal heartbeat messages.
		* Useful for instrumenting connection health (e.g. sent/ok/timeout/disconnected).
		* @param {HeartbeatCallback} callback
		*/
		onHeartbeat(callback) {
			this.heartbeatCallback = callback;
		}
		/**
		* Pings the server and invokes the callback with the RTT in milliseconds
		* @param {(timeDelta: number) => void} callback
		*
		* Returns true if the ping was pushed or false if unable to be pushed.
		*/
		ping(callback) {
			if (!this.isConnected()) return false;
			let ref = this.makeRef();
			let startTime = Date.now();
			this.push({
				topic: "phoenix",
				event: "heartbeat",
				payload: {},
				ref
			});
			let onMsgRef = this.onMessage((msg) => {
				if (msg.ref === ref) {
					this.off([onMsgRef]);
					callback(Date.now() - startTime);
				}
			});
			return true;
		}
		/**
		* @private
		*
		* @param {Function}
		*/
		transportName(transport) {
			switch (transport) {
				case LongPoll: return "LongPoll";
				default: return transport.name;
			}
		}
		/**
		* @private
		*/
		transportConnect() {
			this.connectClock++;
			this.closeWasClean = false;
			let protocols = void 0;
			if (this.authToken) protocols = ["phoenix", `${AUTH_TOKEN_PREFIX}${btoa(this.authToken()).replace(/=/g, "")}`];
			this.conn = new this.transport(this.endPointURL(), protocols);
			this.conn.binaryType = this.binaryType;
			this.conn.timeout = this.longpollerTimeout;
			this.conn.onopen = () => this.onConnOpen();
			this.conn.onerror = (error) => this.onConnError(error);
			this.conn.onmessage = (event) => this.onConnMessage(event);
			this.conn.onclose = (event) => this.onConnClose(event);
		}
		getSession(key) {
			return this.sessionStore && this.sessionStore.getItem(key);
		}
		storeSession(key, val) {
			this.sessionStore && this.sessionStore.setItem(key, val);
		}
		connectWithFallback(fallbackTransport, fallbackThreshold = 2500) {
			clearTimeout(this.fallbackTimer);
			let established = false;
			let primaryTransport = true;
			let openRef, errorRef;
			let fallbackTransportName = this.transportName(fallbackTransport);
			let fallback = (reason) => {
				this.log("transport", `falling back to ${fallbackTransportName}...`, reason);
				this.off([openRef, errorRef]);
				primaryTransport = false;
				this.replaceTransport(fallbackTransport);
				this.transportConnect();
			};
			if (this.getSession(`phx:fallback:${fallbackTransportName}`)) return fallback("memorized");
			this.fallbackTimer = setTimeout(fallback, fallbackThreshold);
			errorRef = this.onError((reason) => {
				this.log("transport", "error", reason);
				if (primaryTransport && !established) {
					clearTimeout(this.fallbackTimer);
					fallback(reason);
				}
			});
			if (this.fallbackRef) this.off([this.fallbackRef]);
			this.fallbackRef = this.onOpen(() => {
				established = true;
				if (!primaryTransport) {
					let fallbackTransportName2 = this.transportName(fallbackTransport);
					if (!this.primaryPassedHealthCheck) this.storeSession(`phx:fallback:${fallbackTransportName2}`, "true");
					return this.log("transport", `established ${fallbackTransportName2} fallback`);
				}
				clearTimeout(this.fallbackTimer);
				this.fallbackTimer = setTimeout(fallback, fallbackThreshold);
				this.ping((rtt) => {
					this.log("transport", "connected to primary after", rtt);
					this.primaryPassedHealthCheck = true;
					clearTimeout(this.fallbackTimer);
				});
			});
			this.transportConnect();
		}
		clearHeartbeats() {
			clearTimeout(this.heartbeatTimer);
			clearTimeout(this.heartbeatTimeoutTimer);
		}
		onConnOpen() {
			if (this.hasLogger()) this.log("transport", `connected to ${this.endPointURL()}`);
			this.closeWasClean = false;
			this.disconnecting = false;
			this.establishedConnections++;
			this.flushSendBuffer();
			this.reconnectTimer.reset();
			if (this.autoSendHeartbeat) this.resetHeartbeat();
			this.triggerStateCallbacks("open");
		}
		/**
		* @private
		*/
		heartbeatTimeout() {
			if (this.pendingHeartbeatRef) {
				this.pendingHeartbeatRef = null;
				this.heartbeatSentAt = null;
				if (this.hasLogger()) this.log("transport", "heartbeat timeout. Attempting to re-establish connection");
				try {
					this.heartbeatCallback("timeout");
				} catch (e) {
					this.log("error", "error in heartbeat callback", e);
				}
				this.triggerChanError(/* @__PURE__ */ new Error("heartbeat timeout"));
				this.closeWasClean = false;
				this.teardown(() => this.reconnectTimer.scheduleTimeout(), WS_CLOSE_NORMAL, "heartbeat timeout");
			}
		}
		resetHeartbeat() {
			if (this.conn && this.conn.skipHeartbeat) return;
			this.pendingHeartbeatRef = null;
			this.clearHeartbeats();
			this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs);
		}
		teardown(callback, code, reason) {
			if (!this.conn) return callback && callback();
			const connToClose = this.conn;
			this.waitForBufferDone(connToClose, () => {
				if (code) connToClose.close(code, reason || "");
				else connToClose.close();
				this.waitForSocketClosed(connToClose, () => {
					if (this.conn === connToClose) {
						this.conn.onopen = function() {};
						this.conn.onerror = function() {};
						this.conn.onmessage = function() {};
						this.conn.onclose = function() {};
						this.conn = null;
					}
					callback && callback();
				});
			});
		}
		waitForBufferDone(conn, callback, tries = 1) {
			if (tries === 5 || !conn.bufferedAmount) {
				callback();
				return;
			}
			setTimeout(() => {
				this.waitForBufferDone(conn, callback, tries + 1);
			}, 150 * tries);
		}
		waitForSocketClosed(conn, callback, tries = 1) {
			if (tries === 5 || conn.readyState === SOCKET_STATES.closed) {
				callback();
				return;
			}
			setTimeout(() => {
				this.waitForSocketClosed(conn, callback, tries + 1);
			}, 150 * tries);
		}
		/**
		* @param {CloseEvent} event
		*/
		onConnClose(event) {
			if (this.conn) this.conn.onclose = () => {};
			if (this.hasLogger()) this.log("transport", "close", event);
			this.triggerChanError(event);
			this.clearHeartbeats();
			if (!this.closeWasClean) this.reconnectTimer.scheduleTimeout();
			this.triggerStateCallbacks("close", event);
		}
		/**
		* @private
		* @param {Event} error
		*/
		onConnError(error) {
			if (this.hasLogger()) this.log("transport", "error", error);
			let transportBefore = this.transport;
			let establishedBefore = this.establishedConnections;
			this.triggerStateCallbacks("error", error, transportBefore, establishedBefore);
			if (transportBefore === this.transport || establishedBefore > 0) this.triggerChanError(error);
		}
		/**
		* @private
		* @param {unknown} [reason] underlying close/error event forwarded to channel error listeners
		*/
		triggerChanError(reason) {
			this.channels.forEach((channel) => {
				if (!(channel.isErrored() || channel.isLeaving() || channel.isClosed())) channel.trigger(CHANNEL_EVENTS.error, reason);
			});
		}
		/**
		* @returns {string}
		*/
		connectionState() {
			switch (this.conn && this.conn.readyState) {
				case SOCKET_STATES.connecting: return "connecting";
				case SOCKET_STATES.open: return "open";
				case SOCKET_STATES.closing: return "closing";
				default: return "closed";
			}
		}
		/**
		* @returns {boolean}
		*/
		isConnected() {
			return this.connectionState() === "open";
		}
		/**
		*
		* @param {Channel} channel
		*/
		remove(channel) {
			this.off(channel.stateChangeRefs);
			this.channels = this.channels.filter((c) => c !== channel);
		}
		/**
		* Removes `onOpen`, `onClose`, `onError,` and `onMessage` registrations.
		*
		* @param {string[]} refs - list of refs returned by calls to
		*                 `onOpen`, `onClose`, `onError,` and `onMessage`
		*/
		off(refs) {
			for (let key in this.stateChangeCallbacks) this.stateChangeCallbacks[key] = this.stateChangeCallbacks[key].filter(([ref]) => {
				return refs.indexOf(ref) === -1;
			});
		}
		/**
		* Initiates a new channel for the given topic
		*
		* @param {string} topic
		* @param {Params | (() => Params)} [chanParams]- Parameters for the channel
		* @returns {Channel}
		*/
		channel(topic, chanParams = {}) {
			let chan = new Channel(topic, chanParams, this);
			this.channels.push(chan);
			return chan;
		}
		/**
		* @param {Message<Record<string, any>>} data
		*/
		push(data) {
			if (this.hasLogger()) {
				let { topic, event, payload, ref, join_ref } = data;
				this.log("push", `${topic} ${event} (${join_ref}, ${ref})`, payload);
			}
			if (this.isConnected()) this.encode(data, (result) => this.conn.send(result));
			else this.sendBuffer.push(() => this.encode(data, (result) => this.conn.send(result)));
		}
		/**
		* Return the next message ref, accounting for overflows
		* @returns {string}
		*/
		makeRef() {
			let newRef = this.ref + 1;
			if (newRef === this.ref) this.ref = 0;
			else this.ref = newRef;
			return this.ref.toString();
		}
		sendHeartbeat() {
			if (!this.isConnected()) {
				try {
					this.heartbeatCallback("disconnected");
				} catch (e) {
					this.log("error", "error in heartbeat callback", e);
				}
				return;
			}
			if (this.pendingHeartbeatRef) {
				this.heartbeatTimeout();
				return;
			}
			this.pendingHeartbeatRef = this.makeRef();
			this.heartbeatSentAt = Date.now();
			this.push({
				topic: "phoenix",
				event: "heartbeat",
				payload: {},
				ref: this.pendingHeartbeatRef
			});
			try {
				this.heartbeatCallback("sent");
			} catch (e) {
				this.log("error", "error in heartbeat callback", e);
			}
			this.heartbeatTimeoutTimer = setTimeout(() => this.heartbeatTimeout(), this.heartbeatIntervalMs);
		}
		flushSendBuffer() {
			if (this.isConnected() && this.sendBuffer.length > 0) {
				this.sendBuffer.forEach((callback) => callback());
				this.sendBuffer = [];
			}
		}
		/**
		* @param {MessageEvent<any>} rawMessage
		*/
		onConnMessage(rawMessage) {
			this.decode(rawMessage.data, (msg) => {
				let { topic, event, payload, ref, join_ref } = msg;
				if (ref && ref === this.pendingHeartbeatRef) {
					const latency = this.heartbeatSentAt ? Date.now() - this.heartbeatSentAt : void 0;
					this.clearHeartbeats();
					try {
						this.heartbeatCallback(payload.status === "ok" ? "ok" : "error", latency);
					} catch (e) {
						this.log("error", "error in heartbeat callback", e);
					}
					this.pendingHeartbeatRef = null;
					this.heartbeatSentAt = null;
					if (this.autoSendHeartbeat) this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs);
				}
				if (this.hasLogger()) this.log("receive", `${payload.status || ""} ${topic} ${event} ${ref && "(" + ref + ")" || ""}`.trim(), payload);
				for (let i = 0; i < this.channels.length; i++) {
					const channel = this.channels[i];
					if (!channel.isMember(topic, event, payload, join_ref)) continue;
					channel.trigger(event, payload, ref, join_ref);
				}
				this.triggerStateCallbacks("message", msg);
			});
		}
		/**
		* @private
		* @template {keyof SocketStateChangeCallbacks} K
		* @param {K} event
		* @param {...Parameters<SocketStateChangeCallbacks[K][number][1]>} args
		* @returns {void}
		*/
		triggerStateCallbacks(event, ...args) {
			try {
				this.stateChangeCallbacks[event].forEach(([_, callback]) => {
					try {
						callback(...args);
					} catch (e) {
						this.log("error", `error in ${event} callback`, e);
					}
				});
			} catch (e) {
				this.log("error", `error triggering ${event} callbacks`, e);
			}
		}
		leaveOpenTopic(topic) {
			let dupChannel = this.channels.find((c) => c.topic === topic && (c.isJoined() || c.isJoining()));
			if (dupChannel) {
				if (this.hasLogger()) this.log("transport", `leaving duplicate topic "${topic}"`);
				dupChannel.leave();
			}
		}
	};
}));
// node_modules/@supabase/realtime-js/dist/main/phoenix/presenceAdapter.js
var require_presenceAdapter = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	const phoenix_1 = require_phoenix_cjs();
	exports.default = class PresenceAdapter {
		constructor(channel, opts) {
			const phoenixOptions = phoenixPresenceOptions(opts);
			this.presence = new phoenix_1.Presence(channel.getChannel(), phoenixOptions);
			this.presence.onJoin((key, currentPresence, newPresence) => {
				const onJoinPayload = PresenceAdapter.onJoinPayload(key, currentPresence, newPresence);
				channel.getChannel().trigger("presence", onJoinPayload);
			});
			this.presence.onLeave((key, currentPresence, leftPresence) => {
				const onLeavePayload = PresenceAdapter.onLeavePayload(key, currentPresence, leftPresence);
				channel.getChannel().trigger("presence", onLeavePayload);
			});
			this.presence.onSync(() => {
				channel.getChannel().trigger("presence", { event: "sync" });
			});
		}
		get state() {
			return PresenceAdapter.transformState(this.presence.state);
		}
		/**
		* @private
		* Remove 'metas' key
		* Change 'phx_ref' to 'presence_ref'
		* Remove 'phx_ref' and 'phx_ref_prev'
		*
		* @example Transform state
		* // returns {
		*  abc123: [
		*    { presence_ref: '2', user_id: 1 },
		*    { presence_ref: '3', user_id: 2 }
		*  ]
		* }
		* RealtimePresence.transformState({
		*  abc123: {
		*    metas: [
		*      { phx_ref: '2', phx_ref_prev: '1' user_id: 1 },
		*      { phx_ref: '3', user_id: 2 }
		*    ]
		*  }
		* })
		*
		*/
		static transformState(state) {
			state = cloneState(state);
			return Object.getOwnPropertyNames(state).reduce((newState, key) => {
				newState[key] = transformState(state[key]);
				return newState;
			}, {});
		}
		static onJoinPayload(key, currentPresence, newPresence) {
			return {
				event: "join",
				key,
				currentPresences: parseCurrentPresences(currentPresence),
				newPresences: transformState(newPresence)
			};
		}
		static onLeavePayload(key, currentPresence, leftPresence) {
			return {
				event: "leave",
				key,
				currentPresences: parseCurrentPresences(currentPresence),
				leftPresences: transformState(leftPresence)
			};
		}
	};
	function transformState(presences) {
		return presences.metas.map((presence) => {
			const descriptors = Object.getOwnPropertyDescriptors(presence);
			const transformedPresence = Object.defineProperties({}, descriptors);
			transformedPresence["presence_ref"] = transformedPresence["phx_ref"];
			delete transformedPresence["phx_ref"];
			delete transformedPresence["phx_ref_prev"];
			return transformedPresence;
		});
	}
	function cloneState(state) {
		return JSON.parse(JSON.stringify(state));
	}
	function phoenixPresenceOptions(opts) {
		return (opts === null || opts === void 0 ? void 0 : opts.events) && { events: opts.events };
	}
	function parseCurrentPresences(currentPresences) {
		return (currentPresences === null || currentPresences === void 0 ? void 0 : currentPresences.metas) ? transformState(currentPresences) : [];
	}
}));
// node_modules/@supabase/realtime-js/dist/main/RealtimePresence.js
var require_RealtimePresence = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.REALTIME_PRESENCE_LISTEN_EVENTS = void 0;
	const presenceAdapter_1 = (init_tslib_es6(), __requireESM(tslib_es6_exports)).__importDefault(require_presenceAdapter());
	var REALTIME_PRESENCE_LISTEN_EVENTS;
	(function(REALTIME_PRESENCE_LISTEN_EVENTS) {
		REALTIME_PRESENCE_LISTEN_EVENTS["SYNC"] = "sync";
		REALTIME_PRESENCE_LISTEN_EVENTS["JOIN"] = "join";
		REALTIME_PRESENCE_LISTEN_EVENTS["LEAVE"] = "leave";
	})(REALTIME_PRESENCE_LISTEN_EVENTS || (exports.REALTIME_PRESENCE_LISTEN_EVENTS = REALTIME_PRESENCE_LISTEN_EVENTS = {}));
	var RealtimePresence = class {
		get state() {
			return this.presenceAdapter.state;
		}
		/**
		* Creates a Presence helper that keeps the local presence state in sync with the server.
		*
		* @param channel - The realtime channel to bind to.
		* @param opts - Optional custom event names, e.g. `{ events: { state: 'state', diff: 'diff' } }`.
		*
		* @category Realtime
		*
		* @example Example for a presence channel
		* ```ts
		* const presence = new RealtimePresence(channel)
		*
		* channel.on('presence', ({ event, key }) => {
		*   console.log(`Presence ${event} on ${key}`)
		* })
		* ```
		*/
		constructor(channel, opts) {
			this.channel = channel;
			this.presenceAdapter = new presenceAdapter_1.default(this.channel.channelAdapter, opts);
		}
	};
	exports.default = RealtimePresence;
}));
// node_modules/@supabase/realtime-js/dist/main/lib/normalizeChannelError.js
var require_normalizeChannelError = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.normalizeChannelError = normalizeChannelError;
	/**
	* Normalize the various shapes a channel error reason can take into a real `Error`.
	*
	* Transport-level channel errors arrive as a `CloseEvent`, a transport `Event`, an `Error`,
	* a string, or `undefined` depending on which path in the underlying socket fired. Server-reply
	* errors arrive as a payload object. This helper produces a consistent `Error` for every case
	* and preserves the original via `cause` so callers can still inspect the raw event.
	*/
	function normalizeChannelError(reason) {
		if (reason instanceof Error) return reason;
		if (typeof reason === "string") return new Error(reason);
		if (reason && typeof reason === "object") {
			const obj = reason;
			if (typeof obj.code === "number") {
				const detail = typeof obj.reason === "string" && obj.reason ? ` (${obj.reason})` : "";
				return new Error(`socket closed: ${obj.code}${detail}`, { cause: reason });
			}
			return new Error("channel error: transport failure", { cause: reason });
		}
		return /* @__PURE__ */ new Error("channel error: connection lost");
	}
}));
// node_modules/@supabase/realtime-js/dist/main/phoenix/channelAdapter.js
var require_channelAdapter = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	const constants_1 = require_constants();
	var ChannelAdapter = class {
		constructor(socket, topic, params) {
			const phoenixParams = phoenixChannelParams(params);
			this.channel = socket.getSocket().channel(topic, phoenixParams);
			this.socket = socket;
		}
		get state() {
			return this.channel.state;
		}
		set state(state) {
			this.channel.state = state;
		}
		get joinedOnce() {
			return this.channel.joinedOnce;
		}
		get joinPush() {
			return this.channel.joinPush;
		}
		get rejoinTimer() {
			return this.channel.rejoinTimer;
		}
		on(event, callback) {
			return this.channel.on(event, callback);
		}
		off(event, refNumber) {
			this.channel.off(event, refNumber);
		}
		subscribe(timeout) {
			return this.channel.join(timeout);
		}
		unsubscribe(timeout) {
			return this.channel.leave(timeout);
		}
		teardown() {
			this.channel.teardown();
		}
		onClose(callback) {
			this.channel.onClose(callback);
		}
		onError(callback) {
			return this.channel.onError(callback);
		}
		push(event, payload, timeout) {
			let push;
			try {
				push = this.channel.push(event, payload, timeout);
			} catch (error) {
				throw new Error(`tried to push '${event}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`);
			}
			if (this.channel.pushBuffer.length > constants_1.MAX_PUSH_BUFFER_SIZE) {
				const removedPush = this.channel.pushBuffer.shift();
				removedPush.cancelTimeout();
				this.socket.log("channel", `discarded push due to buffer overflow: ${removedPush.event}`, removedPush.payload());
			}
			return push;
		}
		updateJoinPayload(payload) {
			const oldPayload = this.channel.joinPush.payload();
			this.channel.joinPush.payload = () => Object.assign(Object.assign({}, oldPayload), payload);
		}
		canPush() {
			return this.socket.isConnected() && this.state === constants_1.CHANNEL_STATES.joined;
		}
		isJoined() {
			return this.state === constants_1.CHANNEL_STATES.joined;
		}
		isJoining() {
			return this.state === constants_1.CHANNEL_STATES.joining;
		}
		isClosed() {
			return this.state === constants_1.CHANNEL_STATES.closed;
		}
		isLeaving() {
			return this.state === constants_1.CHANNEL_STATES.leaving;
		}
		updateFilterBindings(filterBindings) {
			this.channel.filterBindings = filterBindings;
		}
		updatePayloadTransform(callback) {
			this.channel.onMessage = callback;
		}
		/**
		* @internal
		*/
		getChannel() {
			return this.channel;
		}
	};
	exports.default = ChannelAdapter;
	function phoenixChannelParams(options) {
		return { config: Object.assign({
			broadcast: {
				ack: false,
				self: false
			},
			presence: {
				key: "",
				enabled: false
			},
			private: false
		}, options.config) };
	}
}));
// node_modules/@supabase/realtime-js/dist/main/RealtimePostgresFilterBuilder.js
var require_RealtimePostgresFilterBuilder = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.postgresChangesFilter = exports.RealtimePostgresFilterBuilder = void 0;
	const PostgrestReservedCharsRegexp = /[,()"\\]/;
	const needsQuoting = (value) => PostgrestReservedCharsRegexp.test(value) || value !== value.trim();
	const quote = (value) => `"${value.replace(/\\/g, "\\\\").replace(/"/g, "\\\"")}"`;
	const serializeScalar = (value) => {
		const serialized = value === null ? "null" : String(value);
		return needsQuoting(serialized) ? quote(serialized) : serialized;
	};
	const serializeIsValue = (value) => value === null ? "null" : String(value);
	const serialize = (operator, value) => {
		if (operator === "in") {
			const values = Array.isArray(value) ? value : [value];
			if (values.length === 0) throw new Error("Realtime `in` filter requires at least one value.");
			return `in.(${Array.from(new Set(values)).map((v) => serializeScalar(v)).join(",")})`;
		}
		if (operator === "is") return `is.${serializeIsValue(value)}`;
		return `${operator}.${serializeScalar(value)}`;
	};
	/**
	* Fluent builder for Postgres Changes `filter` strings.
	*
	* Each method appends a single `column=operator.value` condition. Multiple
	* conditions are combined with commas, which the Realtime server applies as an
	* `AND`. Pass an instance straight to `channel.on('postgres_changes', …)` — the
	* SDK serializes it to a string automatically — or call {@link build} to obtain
	* the string yourself.
	*
	* The builder mirrors the `postgrest-js` filter API (`eq`, `neq`, `in`, `like`,
	* `not`, …) for the operators that Realtime supports. Values containing reserved
	* characters (`,`, `(`, `)`, `"`, `\`) — or surrounding whitespace — are
	* automatically double-quoted and escaped the same way PostgREST does, so they
	* survive the server's filter parser; all other values are sent verbatim.
	*
	* The filter is snapshotted when passed to `channel.on(...)`; mutating the
	* builder afterwards does not affect an existing subscription. An empty builder
	* serializes to `''`, which the server treats as "no filter".
	*
	* @example
	* channel.on('postgres_changes', {
	*   event: '*',
	*   schema: 'public',
	*   table: 'users',
	*   filter: postgresChangesFilter().eq('id', 1).lt('age', 30), // → 'id=eq.1,age=lt.30'
	* }, (payload) => { ... })
	*/
	var RealtimePostgresFilterBuilder = class {
		constructor() {
			this.filters = [];
		}
		add(column, operator, value, negate = false) {
			const prefix = negate ? "not." : "";
			this.filters.push(`${column}=${prefix}${serialize(operator, value)}`);
			return this;
		}
		/** Match rows where `column` equals `value` (`column=eq.value`). */
		eq(column, value) {
			return this.add(column, "eq", value);
		}
		/** Match rows where `column` does not equal `value` (`column=neq.value`). */
		neq(column, value) {
			return this.add(column, "neq", value);
		}
		/** Match rows where `column` is greater than `value` (`column=gt.value`). */
		gt(column, value) {
			return this.add(column, "gt", value);
		}
		/** Match rows where `column` is greater than or equal to `value` (`column=gte.value`). */
		gte(column, value) {
			return this.add(column, "gte", value);
		}
		/** Match rows where `column` is less than `value` (`column=lt.value`). */
		lt(column, value) {
			return this.add(column, "lt", value);
		}
		/** Match rows where `column` is less than or equal to `value` (`column=lte.value`). */
		lte(column, value) {
			return this.add(column, "lte", value);
		}
		/**
		* Match rows where `column` is one of `values` (`column=in.(a,b,c)`).
		* Requires at least one value; duplicates are removed. An element containing a
		* reserved character is double-quoted (`in.("a,b",c)`), so commas inside an
		* element are preserved. `null` is intentionally not accepted (`IN (null)`
		* never matches in SQL) — use `is`/`not('col','is',null)` for null checks.
		*/
		in(column, values) {
			return this.add(column, "in", values);
		}
		/** Match rows where `column` matches the case-sensitive `pattern` (`column=like.pattern`). */
		like(column, pattern) {
			return this.add(column, "like", pattern);
		}
		/** Match rows where `column` matches the case-insensitive `pattern` (`column=ilike.pattern`). */
		ilike(column, pattern) {
			return this.add(column, "ilike", pattern);
		}
		/** Match rows where `column` matches the POSIX regex `pattern` (`column=match.pattern`). */
		match(column, pattern) {
			return this.add(column, "match", pattern);
		}
		/** Match rows where `column` matches the case-insensitive POSIX regex `pattern` (`column=imatch.pattern`). */
		imatch(column, pattern) {
			return this.add(column, "imatch", pattern);
		}
		/**
		* Match rows where `column` `IS` the given value (`column=is.null`).
		* Accepts `null`, a boolean, or the keywords `'null' | 'true' | 'false' | 'unknown'`.
		*/
		is(column, value) {
			return this.add(column, "is", value);
		}
		/** Match rows where `column` is distinct from `value` (`column=isdistinct.value`). NULL-safe inequality. */
		isDistinct(column, value) {
			return this.add(column, "isdistinct", value);
		}
		not(column, operator, value) {
			return this.add(column, operator, value, true);
		}
		/**
		* Serialize all conditions into the comma-separated (AND) filter string.
		*
		* Conditions are joined by commas, which the server applies as `AND`. A scalar
		* value (or single `in` element) that contains a reserved character — `,`,
		* `(`, `)`, `"`, `\` — or surrounding whitespace is double-quoted and escaped
		* the way PostgREST does, so commas inside a value are preserved rather than
		* read as a condition boundary.
		*/
		build() {
			return this.filters.join(",");
		}
		/** Alias for {@link build}; lets the builder be used wherever a string is expected. */
		toString() {
			return this.build();
		}
	};
	exports.RealtimePostgresFilterBuilder = RealtimePostgresFilterBuilder;
	/**
	* Create a {@link RealtimePostgresFilterBuilder} for composing a Postgres
	* Changes `filter`. Conditions are combined with `AND`.
	*
	* @example
	* import { postgresChangesFilter } from '@supabase/realtime-js'
	*
	* channel.on('postgres_changes', {
	*   event: 'UPDATE',
	*   schema: 'public',
	*   table: 'orders',
	*   filter: postgresChangesFilter().gt('amount', 100).eq('status', 'open'),
	* }, (payload) => { ... })
	*/
	const postgresChangesFilter = () => new RealtimePostgresFilterBuilder();
	exports.postgresChangesFilter = postgresChangesFilter;
}));
// node_modules/@supabase/realtime-js/dist/main/RealtimeChannel.js
var require_RealtimeChannel = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.REALTIME_CHANNEL_STATES = exports.REALTIME_SUBSCRIBE_STATES = exports.REALTIME_LISTEN_TYPES = exports.REALTIME_POSTGRES_CHANGES_LISTEN_EVENT = exports.postgresChangesFilter = exports.RealtimePostgresFilterBuilder = void 0;
	const tslib_1 = (init_tslib_es6(), __requireESM(tslib_es6_exports));
	const constants_1 = require_constants();
	const RealtimePresence_1 = tslib_1.__importDefault(require_RealtimePresence());
	const Transformers = tslib_1.__importStar(require_transformers());
	const transformers_1 = require_transformers();
	const normalizeChannelError_1 = require_normalizeChannelError();
	const channelAdapter_1 = tslib_1.__importDefault(require_channelAdapter());
	const RealtimePostgresFilterBuilder_1 = require_RealtimePostgresFilterBuilder();
	var RealtimePostgresFilterBuilder_2 = require_RealtimePostgresFilterBuilder();
	Object.defineProperty(exports, "RealtimePostgresFilterBuilder", {
		enumerable: true,
		get: function() {
			return RealtimePostgresFilterBuilder_2.RealtimePostgresFilterBuilder;
		}
	});
	Object.defineProperty(exports, "postgresChangesFilter", {
		enumerable: true,
		get: function() {
			return RealtimePostgresFilterBuilder_2.postgresChangesFilter;
		}
	});
	var REALTIME_POSTGRES_CHANGES_LISTEN_EVENT;
	(function(REALTIME_POSTGRES_CHANGES_LISTEN_EVENT) {
		REALTIME_POSTGRES_CHANGES_LISTEN_EVENT["ALL"] = "*";
		REALTIME_POSTGRES_CHANGES_LISTEN_EVENT["INSERT"] = "INSERT";
		REALTIME_POSTGRES_CHANGES_LISTEN_EVENT["UPDATE"] = "UPDATE";
		REALTIME_POSTGRES_CHANGES_LISTEN_EVENT["DELETE"] = "DELETE";
	})(REALTIME_POSTGRES_CHANGES_LISTEN_EVENT || (exports.REALTIME_POSTGRES_CHANGES_LISTEN_EVENT = REALTIME_POSTGRES_CHANGES_LISTEN_EVENT = {}));
	var REALTIME_LISTEN_TYPES;
	(function(REALTIME_LISTEN_TYPES) {
		REALTIME_LISTEN_TYPES["BROADCAST"] = "broadcast";
		REALTIME_LISTEN_TYPES["PRESENCE"] = "presence";
		REALTIME_LISTEN_TYPES["POSTGRES_CHANGES"] = "postgres_changes";
		REALTIME_LISTEN_TYPES["SYSTEM"] = "system";
	})(REALTIME_LISTEN_TYPES || (exports.REALTIME_LISTEN_TYPES = REALTIME_LISTEN_TYPES = {}));
	var REALTIME_SUBSCRIBE_STATES;
	(function(REALTIME_SUBSCRIBE_STATES) {
		REALTIME_SUBSCRIBE_STATES["SUBSCRIBED"] = "SUBSCRIBED";
		REALTIME_SUBSCRIBE_STATES["TIMED_OUT"] = "TIMED_OUT";
		REALTIME_SUBSCRIBE_STATES["CLOSED"] = "CLOSED";
		REALTIME_SUBSCRIBE_STATES["CHANNEL_ERROR"] = "CHANNEL_ERROR";
	})(REALTIME_SUBSCRIBE_STATES || (exports.REALTIME_SUBSCRIBE_STATES = REALTIME_SUBSCRIBE_STATES = {}));
	exports.REALTIME_CHANNEL_STATES = constants_1.CHANNEL_STATES;
	exports.default = class RealtimeChannel {
		get state() {
			return this.channelAdapter.state;
		}
		set state(state) {
			this.channelAdapter.state = state;
		}
		get joinedOnce() {
			return this.channelAdapter.joinedOnce;
		}
		get timeout() {
			return this.socket.timeout;
		}
		get joinPush() {
			return this.channelAdapter.joinPush;
		}
		get rejoinTimer() {
			return this.channelAdapter.rejoinTimer;
		}
		/**
		* Creates a channel that can broadcast messages, sync presence, and listen to Postgres changes.
		*
		* The topic determines which realtime stream you are subscribing to. Config options let you
		* enable acknowledgement for broadcasts, presence tracking, or private channels.
		*
		* @category Realtime
		*
		* @example Using supabase-js (recommended)
		* ```ts
		* import { createClient } from '@supabase/supabase-js'
		*
		* const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
		* const channel = supabase.channel('room1')
		* channel
		*   .on('broadcast', { event: 'cursor-pos' }, (payload) => console.log(payload))
		*   .subscribe()
		* ```
		*
		* @example Standalone import for bundle-sensitive environments
		* ```ts
		* import RealtimeClient from '@supabase/realtime-js'
		*
		* const client = new RealtimeClient('https://xyzcompany.supabase.co/realtime/v1', {
		*   params: { apikey: 'your-publishable-key' },
		* })
		* const channel = new RealtimeChannel('realtime:public:messages', { config: {} }, client)
		* ```
		*/
		constructor(topic, params = { config: {} }, socket) {
			var _a, _b;
			this.topic = topic;
			this.params = params;
			this.socket = socket;
			this.bindings = {};
			this.subTopic = topic.replace(/^realtime:/i, "");
			this.params.config = Object.assign({
				broadcast: {
					ack: false,
					self: false
				},
				presence: {
					key: "",
					enabled: false
				},
				private: false
			}, params.config);
			this.channelAdapter = new channelAdapter_1.default(this.socket.socketAdapter, topic, this.params);
			this.presence = new RealtimePresence_1.default(this);
			this._onClose(() => {
				this.socket._remove(this);
			});
			this._updateFilterTransform();
			this.broadcastEndpointURL = (0, transformers_1.httpEndpointURL)(this.socket.socketAdapter.endPointURL());
			this.private = this.params.config.private || false;
			if (!this.private && ((_b = (_a = this.params.config) === null || _a === void 0 ? void 0 : _a.broadcast) === null || _b === void 0 ? void 0 : _b.replay)) throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`);
		}
		/**
		* Subscribe registers your client with the server.
		*
		* The optional `callback` receives a `status` and, on failure, an `err` argument.
		* Log the full `err` so its `cause`, `name`, and any structured fields aren't hidden
		* behind `err.message`.
		*
		* @category Realtime
		*
		* @example Handling errors
		* ```js
		* supabase.channel('room1').subscribe((status, err) => {
		*   if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
		*     // Log the full error: its `cause` often holds the underlying reason.
		*     console.error(status, err)
		*   }
		* })
		* ```
		*/
		subscribe(callback, timeout = this.timeout) {
			var _a, _b, _c, _d;
			if (!this.socket.isConnected()) this.socket.connect();
			if (this.channelAdapter.isClosed()) {
				const { config: { broadcast, presence, private: isPrivate, postgres_changes_options } } = this.params;
				const postgres_changes = (_b = (_a = this.bindings.postgres_changes) === null || _a === void 0 ? void 0 : _a.map((r) => r.filter)) !== null && _b !== void 0 ? _b : [];
				const presence_enabled = !!this.bindings[REALTIME_LISTEN_TYPES.PRESENCE] && this.bindings[REALTIME_LISTEN_TYPES.PRESENCE].length > 0 || ((_c = this.params.config.presence) === null || _c === void 0 ? void 0 : _c.enabled) === true;
				const accessTokenPayload = {};
				const config = Object.assign({
					broadcast,
					presence: Object.assign(Object.assign({}, presence), { enabled: presence_enabled }),
					postgres_changes,
					private: isPrivate
				}, postgres_changes_options ? { postgres_changes_options } : {});
				if (this.socket.accessTokenValue) accessTokenPayload.access_token = this.socket.accessTokenValue;
				this._onError((reason) => {
					callback === null || callback === void 0 || callback(REALTIME_SUBSCRIBE_STATES.CHANNEL_ERROR, (0, normalizeChannelError_1.normalizeChannelError)(reason));
				});
				this._onClose(() => callback === null || callback === void 0 ? void 0 : callback(REALTIME_SUBSCRIBE_STATES.CLOSED));
				this.updateJoinPayload(Object.assign({ config }, accessTokenPayload));
				this._updateFilterMessage();
				const joinTimeout = (postgres_changes_options === null || postgres_changes_options === void 0 ? void 0 : postgres_changes_options.wait) && postgres_changes.length > 0 ? Math.max(timeout, ((_d = postgres_changes_options.timeout) !== null && _d !== void 0 ? _d : constants_1.DEFAULT_POSTGRES_CHANGES_WAIT_TIMEOUT) + constants_1.POSTGRES_CHANGES_WAIT_ERROR_GRACE) : timeout;
				this.channelAdapter.subscribe(joinTimeout).receive("ok", async ({ postgres_changes }) => {
					if (!this.socket._isManualToken()) this.socket.setAuth();
					if (postgres_changes === void 0) {
						callback === null || callback === void 0 || callback(REALTIME_SUBSCRIBE_STATES.SUBSCRIBED);
						return;
					}
					this._updatePostgresBindings(postgres_changes, callback);
				}).receive("error", (error) => {
					this.state = constants_1.CHANNEL_STATES.errored;
					const message = Object.values(error).join(", ") || "error";
					callback === null || callback === void 0 || callback(REALTIME_SUBSCRIBE_STATES.CHANNEL_ERROR, new Error(message, { cause: error }));
				}).receive("timeout", () => {
					callback === null || callback === void 0 || callback(REALTIME_SUBSCRIBE_STATES.TIMED_OUT);
				});
			}
			return this;
		}
		_updatePostgresBindings(postgres_changes, callback) {
			var _a;
			const clientPostgresBindings = this.bindings.postgres_changes;
			const bindingsLen = (_a = clientPostgresBindings === null || clientPostgresBindings === void 0 ? void 0 : clientPostgresBindings.length) !== null && _a !== void 0 ? _a : 0;
			const newPostgresBindings = [];
			for (let i = 0; i < bindingsLen; i++) {
				const clientPostgresBinding = clientPostgresBindings[i];
				const { filter: { event, schema, table, filter } } = clientPostgresBinding;
				const serverPostgresFilter = postgres_changes && postgres_changes[i];
				if (serverPostgresFilter && serverPostgresFilter.event === event && RealtimeChannel.isFilterValueEqual(serverPostgresFilter.schema, schema) && RealtimeChannel.isFilterValueEqual(serverPostgresFilter.table, table) && RealtimeChannel.isFilterValueEqual(serverPostgresFilter.filter, filter)) newPostgresBindings.push(Object.assign(Object.assign({}, clientPostgresBinding), { id: serverPostgresFilter.id }));
				else {
					this.unsubscribe();
					this.state = constants_1.CHANNEL_STATES.errored;
					callback === null || callback === void 0 || callback(REALTIME_SUBSCRIBE_STATES.CHANNEL_ERROR, /* @__PURE__ */ new Error("mismatch between server and client bindings for postgres changes"));
					return;
				}
			}
			this.bindings.postgres_changes = newPostgresBindings;
			if (this.state != constants_1.CHANNEL_STATES.errored && callback) callback(REALTIME_SUBSCRIBE_STATES.SUBSCRIBED);
		}
		/**
		* Returns the current presence state for this channel.
		*
		* The shape is a map keyed by presence key (for example a user id) where each entry contains the
		* tracked metadata for that user.
		*
		* @category Realtime
		*/
		presenceState() {
			return this.presence.state;
		}
		/**
		* Sends the supplied payload to the presence tracker so other subscribers can see that this
		* client is online. Use `untrack` to stop broadcasting presence for the same key.
		*
		* Tracking makes this client visible to other subscribers immediately, regardless of this
		* channel's `config.presence.enabled` setting or whether it has a `presence` listener — that
		* flag only affects whether *this* client receives presence updates from others (and, on
		* RLS-protected channels, whether it's authorized to do so).
		*
		* @category Realtime
		*/
		async track(payload, opts = {}) {
			return await this.send({
				type: "presence",
				event: "track",
				payload
			}, opts);
		}
		/**
		* Removes the current presence state for this client.
		*
		* @category Realtime
		*/
		async untrack(opts = {}) {
			return await this.send({
				type: "presence",
				event: "untrack"
			}, opts);
		}
		/**
		* Listen to realtime events on this channel.
		* @category Realtime
		*
		* @remarks
		* - By default, Broadcast and Presence are enabled for all projects.
		* - By default, listening to database changes is disabled for new projects due to database performance and security concerns. You can turn it on by managing Realtime's [replication](/docs/guides/api#realtime-api-overview).
		* - You can receive the "previous" data for updates and deletes by setting the table's `REPLICA IDENTITY` to `FULL` (e.g., `ALTER TABLE your_table REPLICA IDENTITY FULL;`).
		* - Row level security is not applied to delete statements. When RLS is enabled and replica identity is set to full, only the primary key is sent to clients.
		*
		* @example Listen to broadcast messages
		* ```js
		* const channel = supabase.channel("room1")
		*
		* channel.on("broadcast", { event: "cursor-pos" }, (payload) => {
		*   console.log("Cursor position received!", payload);
		* }).subscribe((status) => {
		*   if (status === "SUBSCRIBED") {
		*     channel.send({
		*       type: "broadcast",
		*       event: "cursor-pos",
		*       payload: { x: Math.random(), y: Math.random() },
		*     });
		*   }
		* });
		* ```
		*
		* @example Listen to presence sync
		* ```js
		* const channel = supabase.channel('room1')
		* channel
		*   .on('presence', { event: 'sync' }, () => {
		*     console.log('Synced presence state: ', channel.presenceState())
		*   })
		*   .subscribe(async (status) => {
		*     if (status === 'SUBSCRIBED') {
		*       await channel.track({ online_at: new Date().toISOString() })
		*     }
		*   })
		* ```
		*
		* @example Listen to presence join
		* ```js
		* const channel = supabase.channel('room1')
		* channel
		*   .on('presence', { event: 'join' }, ({ newPresences }) => {
		*     console.log('Newly joined presences: ', newPresences)
		*   })
		*   .subscribe(async (status) => {
		*     if (status === 'SUBSCRIBED') {
		*       await channel.track({ online_at: new Date().toISOString() })
		*     }
		*   })
		* ```
		*
		* @example Listen to presence leave
		* ```js
		* const channel = supabase.channel('room1')
		* channel
		*   .on('presence', { event: 'leave' }, ({ leftPresences }) => {
		*     console.log('Newly left presences: ', leftPresences)
		*   })
		*   .subscribe(async (status) => {
		*     if (status === 'SUBSCRIBED') {
		*       await channel.track({ online_at: new Date().toISOString() })
		*       await channel.untrack()
		*     }
		*   })
		* ```
		*
		* Registering the same `postgres_changes` filter more than once on a channel is a no-op: the
		* duplicate is ignored and an error is logged, since the server only ever creates one
		* subscription per distinct filter.
		*
		* @example Listen to all database changes
		* ```js
		* supabase
		*   .channel('room1')
		*   .on('postgres_changes', { event: '*', schema: '*' }, payload => {
		*     console.log('Change received!', payload)
		*   })
		*   .subscribe()
		* ```
		*
		* @example Listen to a specific table
		* ```js
		* supabase
		*   .channel('room1')
		*   .on('postgres_changes', { event: '*', schema: 'public', table: 'countries' }, payload => {
		*     console.log('Change received!', payload)
		*   })
		*   .subscribe()
		* ```
		*
		* @example Listen to inserts
		* ```js
		* supabase
		*   .channel('room1')
		*   .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'countries' }, payload => {
		*     console.log('Change received!', payload)
		*   })
		*   .subscribe()
		* ```
		*
		* @exampleDescription Listen to updates
		* By default, Supabase will send only the updated record. If you want to receive the previous values as well you can
		* enable full replication for the table you are listening to:
		*
		* ```sql
		* alter table "your_table" replica identity full;
		* ```
		*
		* @example Listen to updates
		* ```js
		* supabase
		*   .channel('room1')
		*   .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'countries' }, payload => {
		*     console.log('Change received!', payload)
		*   })
		*   .subscribe()
		* ```
		*
		* @exampleDescription Listen to deletes
		* By default, Supabase does not send deleted records. If you want to receive the deleted record you can
		* enable full replication for the table you are listening to:
		*
		* ```sql
		* alter table "your_table" replica identity full;
		* ```
		*
		* @example Listen to deletes
		* ```js
		* supabase
		*   .channel('room1')
		*   .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'countries' }, payload => {
		*     console.log('Change received!', payload)
		*   })
		*   .subscribe()
		* ```
		*
		* @exampleDescription Listen to multiple events
		* You can chain listeners if you want to listen to multiple events for each table.
		*
		* @example Listen to multiple events
		* ```js
		* supabase
		*   .channel('room1')
		*   .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'countries' }, handleRecordInserted)
		*   .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'countries' }, handleRecordDeleted)
		*   .subscribe()
		* ```
		*
		* @exampleDescription Listen to row level changes
		* You can listen to individual rows using the format `{table}:{col}=eq.{val}` - where `{col}` is the column name, and `{val}` is the value which you want to match.
		*
		* @example Listen to row level changes
		* ```js
		* supabase
		*   .channel('room1')
		*   .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'countries', filter: 'id=eq.200' }, handleRecordUpdated)
		*   .subscribe()
		* ```
		*/
		on(type, filter, callback) {
			const stateCheck = this.channelAdapter.isJoined() || this.channelAdapter.isJoining();
			const typeCheck = type === REALTIME_LISTEN_TYPES.PRESENCE || type === REALTIME_LISTEN_TYPES.POSTGRES_CHANGES;
			if (stateCheck && typeCheck) {
				this.socket.log("channel", `cannot add \`${type}\` callbacks for ${this.topic} after \`subscribe()\`.`);
				throw new Error(`cannot add \`${type}\` callbacks for ${this.topic} after \`subscribe()\`.`);
			}
			return this._on(type, filter, callback);
		}
		/**
		* Sends a broadcast message explicitly via REST API.
		*
		* This method always uses the REST API endpoint regardless of WebSocket connection state.
		* Useful when you want to guarantee REST delivery or when gradually migrating from implicit REST fallback.
		*
		* Payloads that are `ArrayBuffer` or `ArrayBufferView` (e.g. `Uint8Array`) are sent as
		* `application/octet-stream`; all other payloads are JSON-encoded.
		*
		* @param event The name of the broadcast event
		* @param payload Payload to be sent (required)
		* @param opts Options including timeout and persist
		* @returns Promise resolving to object with success status, and error details if failed
		*
		* @category Realtime
		*/
		async httpSend(event, payload, opts = {}) {
			var _a;
			if (payload === void 0 || payload === null) return Promise.reject(/* @__PURE__ */ new Error("Payload is required for httpSend()"));
			const isBinary = payload instanceof ArrayBuffer || ArrayBuffer.isView(payload);
			const headers = {
				apikey: this.socket.apiKey ? this.socket.apiKey : "",
				"Content-Type": isBinary ? "application/octet-stream" : "application/json"
			};
			if (this.socket.accessTokenValue) headers["Authorization"] = `Bearer ${this.socket.accessTokenValue}`;
			const url = new URL(this.broadcastEndpointURL);
			url.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(event)}`;
			if (this.private) url.searchParams.set("private", "true");
			if (opts.persist) {
				if (!this.private) return Promise.reject(/* @__PURE__ */ new Error("Realtime httpSend() cannot store a message on a public channel."));
				const ttl = typeof opts.persist === "object" ? opts.persist.ttl : void 0;
				if (ttl === void 0) url.searchParams.set("persist", "true");
				else url.searchParams.set("persist[ttl]", String(ttl));
			}
			const options = {
				method: "POST",
				headers,
				body: isBinary ? payload : JSON.stringify(payload)
			};
			const response = await this._fetchWithTimeout(url.toString(), options, (_a = opts.timeout) !== null && _a !== void 0 ? _a : this.timeout);
			if (response.status === 202) return { success: true };
			if (response.status === 404) return Promise.reject(/* @__PURE__ */ new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));
			let errorMessage = response.statusText;
			try {
				const errorBody = await response.json();
				errorMessage = errorBody.error || errorBody.message || errorMessage;
			} catch (_b) {}
			return Promise.reject(new Error(errorMessage));
		}
		/**
		* Sends a message into the channel.
		*
		* @param args Arguments to send to channel
		* @param args.type The type of event to send
		* @param args.event The name of the event being sent
		* @param args.payload Payload to be sent
		* @param args.persist Stores the broadcast for replay on a private channel
		* @param opts Options to be used during the send process
		*
		* @category Realtime
		*
		* @remarks
		* - When using REST you don't need to subscribe to the channel
		* - REST calls are only available from 2.37.0 onwards
		* - If you create a channel only to send a REST broadcast, remove it from
		*   the client when the send completes
		*
		* @example Send a message via websocket
		* ```js
		* const channel = supabase.channel('room1')
		*
		* channel.subscribe((status) => {
		*   if (status === 'SUBSCRIBED') {
		*     channel.send({
		*       type: 'broadcast',
		*       event: 'cursor-pos',
		*       payload: { x: Math.random(), y: Math.random() },
		*     })
		*   }
		* })
		* ```
		*
		* @exampleResponse Send a message via websocket
		* ```js
		* ok | timed out | error
		* ```
		*
		* @example Send a message via REST
		* ```js
		* const channel = supabase.channel('room1')
		*
		* try {
		*   await channel.httpSend('cursor-pos', { x: Math.random(), y: Math.random() })
		* } finally {
		*   await supabase.removeChannel(channel)
		* }
		* ```
		*/
		async send(args, opts = {}) {
			var _a, _b;
			if (args.type === "broadcast" && args.persist && (!this.private || this.socket.vsn === constants_1.VSN_1_0_0)) {
				const persistError = this.private ? "Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0." : "Realtime send() cannot store a message on a public channel.";
				if (this.socket.hasLogger()) this.socket.log("channel", persistError);
				else console.error(persistError);
				return "error";
			}
			if (!this.channelAdapter.canPush() && args.type === "broadcast") {
				const fallbackWarning = "Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";
				if (this.socket.hasLogger()) this.socket.log("channel", fallbackWarning);
				else console.warn(fallbackWarning);
				const { event, payload: endpoint_payload } = args;
				if (args.persist) {
					const persistError = "Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";
					if (this.socket.hasLogger()) this.socket.log("channel", persistError);
					else console.error(persistError);
					return "error";
				}
				const headers = {
					apikey: this.socket.apiKey ? this.socket.apiKey : "",
					"Content-Type": "application/json"
				};
				if (this.socket.accessTokenValue) headers["Authorization"] = `Bearer ${this.socket.accessTokenValue}`;
				const options = {
					method: "POST",
					headers,
					body: JSON.stringify({ messages: [{
						topic: this.subTopic,
						event,
						payload: endpoint_payload,
						private: this.private
					}] })
				};
				try {
					const response = await this._fetchWithTimeout(this.broadcastEndpointURL, options, (_a = opts.timeout) !== null && _a !== void 0 ? _a : this.timeout);
					await ((_b = response.body) === null || _b === void 0 ? void 0 : _b.cancel());
					return response.ok ? "ok" : "error";
				} catch (error) {
					if (error instanceof Error && error.name === "AbortError") return "timed out";
					else return "error";
				}
			} else return new Promise((resolve) => {
				var _a, _b, _c, _d;
				const push = this.channelAdapter.push(args.type, args, (_a = opts.timeout) !== null && _a !== void 0 ? _a : this.timeout);
				if (args.type === "broadcast" && !((_d = (_c = (_b = this.params) === null || _b === void 0 ? void 0 : _b.config) === null || _c === void 0 ? void 0 : _c.broadcast) === null || _d === void 0 ? void 0 : _d.ack)) resolve("ok");
				push.receive("ok", () => resolve("ok"));
				push.receive("error", (response) => resolve(args.persist && typeof (response === null || response === void 0 ? void 0 : response.error) === "string" ? response.error : "error"));
				push.receive("timeout", () => resolve("timed out"));
			});
		}
		/**
		* Updates the payload that will be sent the next time the channel joins (reconnects).
		* Useful for rotating access tokens or updating config without re-creating the channel.
		*
		* @category Realtime
		*/
		updateJoinPayload(payload) {
			this.channelAdapter.updateJoinPayload(payload);
		}
		/**
		* Leaves the channel.
		*
		* Unsubscribes from server events, and instructs channel to terminate on server.
		* Triggers onClose() hooks.
		*
		* To receive leave acknowledgements, use the a `receive` hook to bind to the server ack, ie:
		* channel.unsubscribe().receive("ok", () => alert("left!") )
		*
		* @category Realtime
		*/
		async unsubscribe(timeout = this.timeout) {
			return new Promise((resolve) => {
				this.channelAdapter.unsubscribe(timeout).receive("ok", () => resolve("ok")).receive("timeout", () => resolve("timed out")).receive("error", () => resolve("error"));
			});
		}
		/**
		* Destroys and stops related timers.
		*
		* @category Realtime
		*/
		teardown() {
			this.channelAdapter.teardown();
		}
		/** @internal */
		async _fetchWithTimeout(url, options, timeout) {
			const controller = new AbortController();
			const id = setTimeout(() => controller.abort(), timeout);
			const response = await this.socket.fetch(url, Object.assign(Object.assign({}, options), { signal: controller.signal }));
			clearTimeout(id);
			return response;
		}
		/** @internal */
		_on(type, filter, callback) {
			var _a;
			const typeLower = type.toLocaleLowerCase();
			const filterValue = filter === null || filter === void 0 ? void 0 : filter.filter;
			if (filterValue instanceof RealtimePostgresFilterBuilder_1.RealtimePostgresFilterBuilder || typeof filterValue === "object" && filterValue !== null && typeof filterValue.build === "function") filter = Object.assign(Object.assign({}, filter), { filter: filterValue.build() });
			if (typeLower === REALTIME_LISTEN_TYPES.POSTGRES_CHANGES) {
				if ((_a = this.bindings[typeLower]) === null || _a === void 0 ? void 0 : _a.find((bind) => RealtimeChannel.isSamePostgresFilter(bind.filter, filter))) {
					this.socket.log("error", `duplicate \`postgres_changes\` binding for ${this.topic} ignored`, filter);
					return this;
				}
			}
			const ref = this.channelAdapter.on(type, callback);
			const binding = {
				type: typeLower,
				filter,
				callback,
				ref
			};
			if (this.bindings[typeLower]) this.bindings[typeLower].push(binding);
			else this.bindings[typeLower] = [binding];
			this._updateFilterMessage();
			return this;
		}
		/**
		* Registers a callback that will be executed when the channel closes.
		*
		* @internal
		*/
		_onClose(callback) {
			this.channelAdapter.onClose(callback);
		}
		/**
		* Registers a callback that will be executed when the channel encounteres an error.
		*
		* @internal
		*/
		_onError(callback) {
			this.channelAdapter.onError(callback);
		}
		/** @internal */
		_updateFilterMessage() {
			this.channelAdapter.updateFilterBindings((binding, payload, ref) => {
				var _a, _b, _c, _d, _e, _f, _g;
				const typeLower = binding.event.toLocaleLowerCase();
				if (this._notThisChannelEvent(typeLower, ref)) return false;
				const bind = (_a = this.bindings[typeLower]) === null || _a === void 0 ? void 0 : _a.find((bind) => bind.ref === binding.ref);
				if (!bind) return true;
				if ([
					"broadcast",
					"presence",
					"postgres_changes"
				].includes(typeLower)) {
					if ("id" in bind) {
						const bindId = bind.id;
						const bindEvent = (_b = bind.filter) === null || _b === void 0 ? void 0 : _b.event;
						return bindId && ((_c = payload.ids) === null || _c === void 0 ? void 0 : _c.includes(bindId)) && (bindEvent === "*" || (bindEvent === null || bindEvent === void 0 ? void 0 : bindEvent.toLocaleLowerCase()) === ((_d = payload.data) === null || _d === void 0 ? void 0 : _d.type.toLocaleLowerCase()));
					} else {
						const bindEvent = (_f = (_e = bind === null || bind === void 0 ? void 0 : bind.filter) === null || _e === void 0 ? void 0 : _e.event) === null || _f === void 0 ? void 0 : _f.toLocaleLowerCase();
						return bindEvent === "*" || bindEvent === ((_g = payload === null || payload === void 0 ? void 0 : payload.event) === null || _g === void 0 ? void 0 : _g.toLocaleLowerCase());
					}
				} else return bind.type.toLocaleLowerCase() === typeLower;
			});
		}
		/** @internal */
		_notThisChannelEvent(event, ref) {
			const { close, error, leave, join } = constants_1.CHANNEL_EVENTS;
			return ref && [
				close,
				error,
				leave,
				join
			].includes(event) && ref !== this.joinPush.ref;
		}
		/** @internal */
		_updateFilterTransform() {
			this.channelAdapter.updatePayloadTransform((event, payload, ref) => {
				if (typeof payload === "object" && "ids" in payload) {
					const postgresChanges = payload.data;
					const { schema, table, commit_timestamp, type, errors } = postgresChanges;
					return Object.assign(Object.assign({}, {
						schema,
						table,
						commit_timestamp,
						eventType: type,
						new: {},
						old: {},
						errors
					}), this._getPayloadRecords(postgresChanges));
				}
				return payload;
			});
		}
		copyBindings(other) {
			if (this.joinedOnce) throw new Error("cannot copy bindings into joined channel");
			for (const kind in other.bindings) for (const binding of other.bindings[kind]) this._on(binding.type, binding.filter, binding.callback);
		}
		/**
		* Compares two optional filter values for equality.
		* Treats undefined, null, and empty string as equivalent empty values.
		* @internal
		*/
		static isFilterValueEqual(serverValue, clientValue) {
			return (serverValue !== null && serverValue !== void 0 ? serverValue : void 0) === (clientValue !== null && clientValue !== void 0 ? clientValue : void 0);
		}
		/**
		* Two `postgres_changes` filters are the same when the server would collapse them into a single
		* subscription.
		* @internal
		*/
		static isSamePostgresFilter(a, b) {
			var _a, _b, _c, _d;
			const selectA = (_b = (_a = a === null || a === void 0 ? void 0 : a.select) === null || _a === void 0 ? void 0 : _a.join()) !== null && _b !== void 0 ? _b : void 0;
			const selectB = (_d = (_c = b === null || b === void 0 ? void 0 : b.select) === null || _c === void 0 ? void 0 : _c.join()) !== null && _d !== void 0 ? _d : void 0;
			return (a === null || a === void 0 ? void 0 : a.event) === (b === null || b === void 0 ? void 0 : b.event) && RealtimeChannel.isFilterValueEqual(a === null || a === void 0 ? void 0 : a.schema, b === null || b === void 0 ? void 0 : b.schema) && RealtimeChannel.isFilterValueEqual(a === null || a === void 0 ? void 0 : a.table, b === null || b === void 0 ? void 0 : b.table) && RealtimeChannel.isFilterValueEqual(a === null || a === void 0 ? void 0 : a.filter, b === null || b === void 0 ? void 0 : b.filter) && selectA === selectB;
		}
		/** @internal */
		_getPayloadRecords(payload) {
			const records = {
				new: {},
				old: {}
			};
			if (payload.type === "INSERT" || payload.type === "UPDATE") records.new = Transformers.convertChangeData(payload.columns, payload.record);
			if (payload.type === "UPDATE" || payload.type === "DELETE") records.old = Transformers.convertChangeData(payload.columns, payload.old_record);
			return records;
		}
	};
}));
// node_modules/@supabase/realtime-js/dist/main/phoenix/socketAdapter.js
var require_socketAdapter = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	const phoenix_1 = require_phoenix_cjs();
	const constants_1 = require_constants();
	var SocketAdapter = class {
		constructor(endPoint, options) {
			this.socket = new phoenix_1.Socket(endPoint, options);
		}
		get timeout() {
			return this.socket.timeout;
		}
		get endPoint() {
			return this.socket.endPoint;
		}
		get transport() {
			return this.socket.transport;
		}
		get heartbeatIntervalMs() {
			return this.socket.heartbeatIntervalMs;
		}
		get heartbeatCallback() {
			return this.socket.heartbeatCallback;
		}
		set heartbeatCallback(callback) {
			this.socket.heartbeatCallback = callback;
		}
		get heartbeatTimer() {
			return this.socket.heartbeatTimer;
		}
		get pendingHeartbeatRef() {
			return this.socket.pendingHeartbeatRef;
		}
		get reconnectTimer() {
			return this.socket.reconnectTimer;
		}
		get vsn() {
			return this.socket.vsn;
		}
		get encode() {
			return this.socket.encode;
		}
		get decode() {
			return this.socket.decode;
		}
		get reconnectAfterMs() {
			return this.socket.reconnectAfterMs;
		}
		get sendBuffer() {
			return this.socket.sendBuffer;
		}
		get stateChangeCallbacks() {
			return this.socket.stateChangeCallbacks;
		}
		connect() {
			this.socket.connect();
		}
		disconnect(callback, code, reason, timeout = 1e4) {
			return new Promise((resolve) => {
				setTimeout(() => resolve("timeout"), timeout);
				this.socket.disconnect(() => {
					callback();
					resolve("ok");
				}, code, reason);
			});
		}
		push(data) {
			this.socket.push(data);
		}
		log(kind, msg, data) {
			this.socket.log(kind, msg, data);
		}
		hasLogger() {
			return this.socket.hasLogger();
		}
		makeRef() {
			return this.socket.makeRef();
		}
		onOpen(callback) {
			this.socket.onOpen(callback);
		}
		onClose(callback) {
			this.socket.onClose(callback);
		}
		onError(callback) {
			this.socket.onError(callback);
		}
		onMessage(callback) {
			this.socket.onMessage(callback);
		}
		isConnected() {
			return this.socket.isConnected();
		}
		isConnecting() {
			return this.socket.connectionState() == constants_1.CONNECTION_STATE.connecting;
		}
		isDisconnecting() {
			return this.socket.connectionState() == constants_1.CONNECTION_STATE.closing;
		}
		connectionState() {
			return this.socket.connectionState();
		}
		endPointURL() {
			return this.socket.endPointURL();
		}
		sendHeartbeat() {
			this.socket.sendHeartbeat();
		}
		/**
		* @internal
		*/
		getSocket() {
			return this.socket;
		}
	};
	exports.default = SocketAdapter;
}));
// node_modules/@supabase/realtime-js/dist/main/RealtimeClient.js
var require_RealtimeClient = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	const tslib_1 = (init_tslib_es6(), __requireESM(tslib_es6_exports));
	const websocket_factory_1 = tslib_1.__importDefault(require_websocket_factory());
	const constants_1 = require_constants();
	const serializer_1 = tslib_1.__importDefault(require_serializer());
	const transformers_1 = require_transformers();
	const RealtimeChannel_1 = tslib_1.__importDefault(require_RealtimeChannel());
	const socketAdapter_1 = tslib_1.__importDefault(require_socketAdapter());
	const CONNECTION_TIMEOUTS = {
		HEARTBEAT_INTERVAL: 25e3,
		RECONNECT_DELAY: 10,
		HEARTBEAT_TIMEOUT_FALLBACK: 100
	};
	const RECONNECT_INTERVALS = [
		1e3,
		2e3,
		5e3,
		1e4
	];
	const DEFAULT_RECONNECT_FALLBACK = 1e4;
	function createMemorySessionStorage() {
		const store = /* @__PURE__ */ new Map();
		return {
			get length() {
				return store.size;
			},
			clear() {
				store.clear();
			},
			getItem(key) {
				return store.has(key) ? store.get(key) : null;
			},
			key(index) {
				var _a;
				return (_a = Array.from(store.keys())[index]) !== null && _a !== void 0 ? _a : null;
			},
			removeItem(key) {
				store.delete(key);
			},
			setItem(key, value) {
				store.set(key, String(value));
			}
		};
	}
	function resolveSessionStorage() {
		try {
			if (typeof globalThis !== "undefined" && globalThis.sessionStorage) return globalThis.sessionStorage;
		} catch (_a) {}
		return createMemorySessionStorage();
	}
	const WORKER_SCRIPT = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
	var RealtimeClient = class {
		get endPoint() {
			return this.socketAdapter.endPoint;
		}
		get timeout() {
			return this.socketAdapter.timeout;
		}
		get transport() {
			return this.socketAdapter.transport;
		}
		get heartbeatCallback() {
			return this.socketAdapter.heartbeatCallback;
		}
		get heartbeatIntervalMs() {
			return this.socketAdapter.heartbeatIntervalMs;
		}
		get heartbeatTimer() {
			if (this.worker) return this._workerHeartbeatTimer;
			return this.socketAdapter.heartbeatTimer;
		}
		get pendingHeartbeatRef() {
			if (this.worker) return this._pendingWorkerHeartbeatRef;
			return this.socketAdapter.pendingHeartbeatRef;
		}
		get reconnectTimer() {
			return this.socketAdapter.reconnectTimer;
		}
		get vsn() {
			return this.socketAdapter.vsn;
		}
		get encode() {
			return this.socketAdapter.encode;
		}
		get decode() {
			return this.socketAdapter.decode;
		}
		get reconnectAfterMs() {
			return this.socketAdapter.reconnectAfterMs;
		}
		get sendBuffer() {
			return this.socketAdapter.sendBuffer;
		}
		get stateChangeCallbacks() {
			return this.socketAdapter.stateChangeCallbacks;
		}
		/**
		* Initializes the Socket.
		*
		* @param endPoint The string WebSocket endpoint, ie, "ws://example.com/socket", "wss://example.com", "/socket" (inherited host & protocol)
		* @param options.transport The Websocket Transport, for example WebSocket. This can be a custom implementation
		* @param options.timeout The default timeout in milliseconds to trigger push timeouts.
		* @param options.params The optional params to pass when connecting.
		* @param options.headers Deprecated: headers cannot be set on websocket connections and this option will be removed in the future.
		* @param options.heartbeatIntervalMs The millisec interval to send a heartbeat message.
		* @param options.heartbeatCallback The optional function to handle heartbeat status and latency.
		* @param options.logger The optional function for specialized logging, ie: logger: (kind, msg, data) => { console.log(`${kind}: ${msg}`, data) }
		* @param options.logLevel Sets the log level for Realtime
		* @param options.encode The function to encode outgoing messages. Defaults to JSON: (payload, callback) => callback(JSON.stringify(payload))
		* @param options.decode The function to decode incoming messages. Defaults to Serializer's decode.
		* @param options.reconnectAfterMs he optional function that returns the millsec reconnect interval. Defaults to stepped backoff off.
		* @param options.worker Use Web Worker to set a side flow. Defaults to false.
		* @param options.workerUrl The URL of the worker script. Defaults to https://realtime.supabase.com/worker.js that includes a heartbeat event call to keep the connection alive.
		* @param options.vsn The protocol version to use when connecting. Supported versions are "1.0.0" and "2.0.0". Defaults to "2.0.0".
		*
		* @category Realtime
		*
		* @example Using supabase-js (recommended)
		* ```ts
		* import { createClient } from '@supabase/supabase-js'
		*
		* const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
		* const channel = supabase.channel('room1')
		* channel
		*   .on('broadcast', { event: 'cursor-pos' }, (payload) => console.log(payload))
		*   .subscribe()
		* ```
		*
		* @example Standalone import for bundle-sensitive environments
		* ```ts
		* import RealtimeClient from '@supabase/realtime-js'
		*
		* const client = new RealtimeClient('https://xyzcompany.supabase.co/realtime/v1', {
		*   params: { apikey: 'your-publishable-key' },
		* })
		* client.connect()
		* ```
		*/
		constructor(endPoint, options) {
			var _a;
			this.channels = new Array();
			this.accessTokenValue = null;
			this.accessToken = null;
			this.apiKey = null;
			this.httpEndpoint = "";
			/** @deprecated headers cannot be set on websocket connections */
			this.headers = {};
			this.params = {};
			this.ref = 0;
			this.serializer = new serializer_1.default();
			this._manuallySetToken = false;
			this._authPromise = null;
			this._authGeneration = 0;
			this._workerHeartbeatTimer = void 0;
			this._pendingWorkerHeartbeatRef = null;
			this._pendingDisconnectTimer = null;
			this._disconnectOnEmptyChannelsAfterMs = 0;
			/**
			* Use either custom fetch, if provided, or default fetch to make HTTP requests
			*
			* @internal
			*/
			this._resolveFetch = (customFetch) => {
				if (customFetch) return (...args) => customFetch(...args);
				return (...args) => fetch(...args);
			};
			if (!((_a = options === null || options === void 0 ? void 0 : options.params) === null || _a === void 0 ? void 0 : _a.apikey)) throw new Error("API key is required to connect to Realtime");
			this.apiKey = options.params.apikey;
			const socketAdapterOptions = this._initializeOptions(options);
			this.socketAdapter = new socketAdapter_1.default(endPoint, socketAdapterOptions);
			this.httpEndpoint = (0, transformers_1.httpEndpointURL)(endPoint);
			this.fetch = this._resolveFetch(options === null || options === void 0 ? void 0 : options.fetch);
		}
		/**
		* Connects the socket, unless already connected.
		*
		* @category Realtime
		*/
		connect() {
			if (this.isConnecting() || this.isDisconnecting() || this.isConnected()) return;
			if (this.accessToken && !this._authPromise) this._setAuthSafely("connect");
			this._setupConnectionHandlers();
			try {
				this.socketAdapter.connect();
			} catch (error) {
				const errorMessage = error.message;
				throw new Error(`WebSocket not available: ${errorMessage}`);
			}
			this._handleNodeJsRaceCondition();
		}
		/**
		* Returns the URL of the websocket.
		* @returns string The URL of the websocket.
		*
		* @category Realtime
		*/
		endpointURL() {
			return this.socketAdapter.endPointURL();
		}
		/**
		* Disconnects the socket.
		*
		* @param code A numeric status code to send on disconnect.
		* @param reason A custom reason for the disconnect.
		*
		* @category Realtime
		*/
		async disconnect(code, reason) {
			this._cancelPendingDisconnect();
			if (this.isDisconnecting()) return "ok";
			return await this.socketAdapter.disconnect(() => {
				clearInterval(this._workerHeartbeatTimer);
				this._terminateWorker();
			}, code, reason);
		}
		/**
		* Returns all created channels
		*
		* @category Realtime
		*/
		getChannels() {
			return this.channels;
		}
		/**
		* Unsubscribes, removes and tears down a single channel
		* @param channel A RealtimeChannel instance
		*
		* @category Realtime
		*/
		async removeChannel(channel) {
			const status = await channel.unsubscribe();
			if (status === "ok") channel.teardown();
			return status;
		}
		/**
		* Unsubscribes, removes and tears down all channels
		*
		* @category Realtime
		*/
		async removeAllChannels() {
			const promises = this.channels.map(async (channel) => {
				const result = await channel.unsubscribe();
				channel.teardown();
				return result;
			});
			const result = await Promise.all(promises);
			await this.disconnect();
			return result;
		}
		/**
		* Logs the message.
		*
		* For customized logging, `this.logger` can be overridden in Client constructor.
		*
		* @category Realtime
		*/
		log(kind, msg, data) {
			this.socketAdapter.log(kind, msg, data);
		}
		/**
		* Returns true if a custom `logger` has been configured on this client.
		*
		* @category Realtime
		*/
		hasLogger() {
			return this.socketAdapter.hasLogger();
		}
		/**
		* Returns the current state of the socket.
		*
		* @category Realtime
		*/
		connectionState() {
			return this.socketAdapter.connectionState() || constants_1.CONNECTION_STATE.closed;
		}
		/**
		* Returns `true` is the connection is open.
		*
		* @category Realtime
		*/
		isConnected() {
			return this.socketAdapter.isConnected();
		}
		/**
		* Returns `true` if the connection is currently connecting.
		*
		* @category Realtime
		*/
		isConnecting() {
			return this.socketAdapter.isConnecting();
		}
		/**
		* Returns `true` if the connection is currently disconnecting.
		*
		* @category Realtime
		*/
		isDisconnecting() {
			return this.socketAdapter.isDisconnecting();
		}
		/**
		* Creates (or reuses) a {@link RealtimeChannel} for the provided topic.
		*
		* Topics are automatically prefixed with `realtime:` to match the Realtime service.
		* If a channel with the same topic already exists it will be returned instead of creating
		* a duplicate connection.
		*
		* @category Realtime
		*/
		channel(topic, params = { config: {} }) {
			const realtimeTopic = `realtime:${topic}`;
			const exists = this.getChannels().find((c) => c.topic === realtimeTopic);
			if (!exists) {
				const chan = new RealtimeChannel_1.default(`realtime:${topic}`, params, this);
				this._cancelPendingDisconnect();
				this.channels.push(chan);
				return chan;
			} else return exists;
		}
		/**
		* Push out a message if the socket is connected.
		*
		* If the socket is not connected, the message gets enqueued within a local buffer, and sent out when a connection is next established.
		*
		* @category Realtime
		*/
		push(data) {
			this.socketAdapter.push(data);
		}
		/**
		* Sets the JWT access token used for channel subscription authorization and Realtime RLS.
		*
		* If param is null it will use the `accessToken` callback function or the token set on the client.
		*
		* On callback used, it will set the value of the token internal to the client.
		*
		* When a token is explicitly provided AND no `accessToken` callback is configured,
		* it will be preserved across channel operations (including removeChannel and
		* resubscribe) and the client stays in manual-token mode.
		*
		* When an `accessToken` callback IS configured, the callback is the source of truth:
		* the client remains in callback mode and continues to refresh from it on heartbeat,
		* even after a bootstrap/override `setAuth(token)` call.
		*
		* The callback is called on connect and on every heartbeat (`heartbeatIntervalMs`,
		* default 25000ms). Its token must stay valid past the next call, or the server closes
		* the channel at expiry with no automatic resubscribe.
		*
		* @param token A JWT string to override the token set on the client.
		*
		* @example Setting the authorization header
		* // Use a manual token (preserved across resubscribes when no accessToken callback is set)
		* client.realtime.setAuth('my-custom-jwt')
		*
		* // Switch back to using the accessToken callback
		* client.realtime.setAuth()
		*
		* @category Realtime
		*/
		async setAuth(token = null) {
			const authGeneration = ++this._authGeneration;
			const authPromise = this._performAuth(token, authGeneration);
			if (authGeneration === this._authGeneration) this._authPromise = authPromise;
			try {
				await authPromise;
			} finally {
				if (this._authPromise === authPromise) this._authPromise = null;
			}
		}
		/**
		* Returns true if the current access token was explicitly set via setAuth(token),
		* false if it was obtained via the accessToken callback.
		* @internal
		*/
		_isManualToken() {
			return this._manuallySetToken;
		}
		/**
		* Sends a heartbeat message if the socket is connected.
		*
		* @category Realtime
		*/
		async sendHeartbeat() {
			this.socketAdapter.sendHeartbeat();
		}
		/**
		* Sets a callback that receives lifecycle events for internal heartbeat messages.
		* Useful for instrumenting connection health (e.g. sent/ok/timeout).
		*
		* @category Realtime
		*/
		onHeartbeat(callback) {
			this.socketAdapter.heartbeatCallback = this._wrapHeartbeatCallback(callback);
		}
		/**
		* Return the next message ref, accounting for overflows
		*
		* @internal
		*/
		_makeRef() {
			return this.socketAdapter.makeRef();
		}
		/**
		* Removes a channel from RealtimeClient
		*
		* @param channel An open subscription.
		*
		* @internal
		*/
		_remove(channel) {
			this.channels = this.channels.filter((c) => c.topic !== channel.topic);
			if (this.channels.length === 0) {
				this.log("transport", "no channels remaining, scheduling disconnect");
				this._schedulePendingDisconnect();
			}
		}
		/** @internal */
		_schedulePendingDisconnect() {
			this._cancelPendingDisconnect();
			if (this._disconnectOnEmptyChannelsAfterMs === 0) {
				this.log("transport", "disconnecting immediately - no channels");
				this.disconnect();
				return;
			}
			this._pendingDisconnectTimer = setTimeout(() => {
				this._pendingDisconnectTimer = null;
				if (this.channels.length === 0) {
					this.log("transport", "deferred disconnect fired - no channels, disconnecting");
					this.disconnect();
				}
			}, this._disconnectOnEmptyChannelsAfterMs);
			this.log("transport", `deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`);
		}
		/** @internal */
		_cancelPendingDisconnect() {
			if (this._pendingDisconnectTimer !== null) {
				this.log("transport", "pending disconnect cancelled - channel activity detected");
				clearTimeout(this._pendingDisconnectTimer);
				this._pendingDisconnectTimer = null;
			}
		}
		/**
		* Perform the actual auth operation
		* @internal
		*/
		async _performAuth(token, authGeneration) {
			let tokenToSend;
			let isManualToken = false;
			if (token) {
				tokenToSend = token;
				isManualToken = true;
			} else if (this.accessToken) try {
				tokenToSend = await this.accessToken();
			} catch (e) {
				this.log("error", "Error fetching access token from callback", e);
				tokenToSend = this.accessTokenValue;
			}
			else tokenToSend = this.accessTokenValue;
			if (authGeneration !== this._authGeneration) return;
			if (this.accessToken) this._manuallySetToken = false;
			else if (isManualToken) this._manuallySetToken = true;
			if (this.accessTokenValue != tokenToSend) {
				this.accessTokenValue = tokenToSend;
				this.channels.forEach((channel) => {
					const payload = {
						access_token: tokenToSend,
						version: constants_1.DEFAULT_VERSION
					};
					channel.updateJoinPayload(payload);
					if (channel.joinedOnce && channel.channelAdapter.isJoined()) channel.channelAdapter.push(constants_1.CHANNEL_EVENTS.access_token, { access_token: tokenToSend });
				});
			}
		}
		/**
		* Wait for any in-flight auth operations to complete
		* @internal
		*/
		async _waitForAuthIfNeeded() {
			if (this._authPromise) await this._authPromise;
		}
		/**
		* Safely call setAuth with standardized error handling
		* @internal
		*/
		_setAuthSafely(context = "general") {
			if (!this._isManualToken()) this.setAuth().catch((e) => {
				this.log("error", `Error setting auth in ${context}`, e);
			});
		}
		/** @internal */
		_setupConnectionHandlers() {
			this.socketAdapter.onOpen(() => {
				(this._authPromise || (this.accessToken && !this.accessTokenValue ? this.setAuth() : Promise.resolve())).catch((e) => {
					this.log("error", "error waiting for auth on connect", e);
				});
				if (this.worker && !this.workerRef) this._startWorkerHeartbeat();
			});
			this.socketAdapter.onClose(() => {
				if (this.worker && this.workerRef) this._terminateWorker();
			});
			this.socketAdapter.onMessage((message) => {
				if (message.ref && message.ref === this._pendingWorkerHeartbeatRef) this._pendingWorkerHeartbeatRef = null;
			});
		}
		/** @internal */
		_handleNodeJsRaceCondition() {
			if (this.socketAdapter.isConnected()) this.socketAdapter.getSocket().onConnOpen();
		}
		/** @internal */
		_wrapHeartbeatCallback(heartbeatCallback) {
			return (status, latency) => {
				if (status === "disconnected") return;
				if (status == "sent") this._setAuthSafely();
				if (heartbeatCallback) heartbeatCallback(status, latency);
			};
		}
		/** @internal */
		_startWorkerHeartbeat() {
			if (this.workerUrl) this.log("worker", `starting worker for from ${this.workerUrl}`);
			else this.log("worker", `starting default worker`);
			const objectUrl = this._workerObjectUrl(this.workerUrl);
			this.workerRef = new Worker(objectUrl);
			this.workerRef.onerror = (error) => {
				this.log("worker", "worker error", error.message);
				this._terminateWorker();
				this.disconnect();
			};
			this.workerRef.onmessage = (event) => {
				if (event.data.event === "keepAlive") this.sendHeartbeat();
			};
			this.workerRef.postMessage({
				event: "start",
				interval: this.heartbeatIntervalMs
			});
		}
		/**
		* Terminate the Web Worker and clear the reference
		* @internal
		*/
		_terminateWorker() {
			if (this.workerRef) {
				this.log("worker", "terminating worker");
				this.workerRef.terminate();
				this.workerRef = void 0;
			}
		}
		/** @internal */
		_workerObjectUrl(url) {
			let result_url;
			if (url) result_url = url;
			else {
				const blob = new Blob([WORKER_SCRIPT], { type: "application/javascript" });
				result_url = URL.createObjectURL(blob);
			}
			return result_url;
		}
		/**
		* Initialize socket options with defaults
		* @internal
		*/
		_initializeOptions(options) {
			var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
			this.worker = (_a = options === null || options === void 0 ? void 0 : options.worker) !== null && _a !== void 0 ? _a : false;
			this.accessToken = (_b = options === null || options === void 0 ? void 0 : options.accessToken) !== null && _b !== void 0 ? _b : null;
			const result = {};
			result.timeout = (_c = options === null || options === void 0 ? void 0 : options.timeout) !== null && _c !== void 0 ? _c : constants_1.DEFAULT_TIMEOUT;
			result.heartbeatIntervalMs = (_d = options === null || options === void 0 ? void 0 : options.heartbeatIntervalMs) !== null && _d !== void 0 ? _d : CONNECTION_TIMEOUTS.HEARTBEAT_INTERVAL;
			this._disconnectOnEmptyChannelsAfterMs = (_e = options === null || options === void 0 ? void 0 : options.disconnectOnEmptyChannelsAfterMs) !== null && _e !== void 0 ? _e : 2 * ((_f = options === null || options === void 0 ? void 0 : options.heartbeatIntervalMs) !== null && _f !== void 0 ? _f : CONNECTION_TIMEOUTS.HEARTBEAT_INTERVAL);
			result.transport = (_g = options === null || options === void 0 ? void 0 : options.transport) !== null && _g !== void 0 ? _g : websocket_factory_1.default.getWebSocketConstructor();
			result.params = options === null || options === void 0 ? void 0 : options.params;
			result.logger = options === null || options === void 0 ? void 0 : options.logger;
			result.heartbeatCallback = this._wrapHeartbeatCallback(options === null || options === void 0 ? void 0 : options.heartbeatCallback);
			result.sessionStorage = (_h = options === null || options === void 0 ? void 0 : options.sessionStorage) !== null && _h !== void 0 ? _h : resolveSessionStorage();
			result.reconnectAfterMs = (_j = options === null || options === void 0 ? void 0 : options.reconnectAfterMs) !== null && _j !== void 0 ? _j : ((tries) => {
				return RECONNECT_INTERVALS[tries - 1] || DEFAULT_RECONNECT_FALLBACK;
			});
			let defaultEncode;
			let defaultDecode;
			const vsn = (_k = options === null || options === void 0 ? void 0 : options.vsn) !== null && _k !== void 0 ? _k : constants_1.DEFAULT_VSN;
			switch (vsn) {
				case constants_1.VSN_1_0_0:
					defaultEncode = (payload, callback) => {
						return callback(JSON.stringify(payload));
					};
					defaultDecode = (payload, callback) => {
						return callback(JSON.parse(payload));
					};
					break;
				case constants_1.VSN_2_0_0:
					defaultEncode = this.serializer.encode.bind(this.serializer);
					defaultDecode = this.serializer.decode.bind(this.serializer);
					break;
				default: throw new Error(`Unsupported serializer version: ${vsn}`);
			}
			result.vsn = vsn;
			result.encode = (_l = options === null || options === void 0 ? void 0 : options.encode) !== null && _l !== void 0 ? _l : defaultEncode;
			result.decode = (_m = options === null || options === void 0 ? void 0 : options.decode) !== null && _m !== void 0 ? _m : defaultDecode;
			result.beforeReconnect = this._reconnectAuth.bind(this);
			if ((options === null || options === void 0 ? void 0 : options.logLevel) || (options === null || options === void 0 ? void 0 : options.log_level)) {
				this.logLevel = options.logLevel || options.log_level;
				result.params = Object.assign(Object.assign({}, result.params), { log_level: this.logLevel });
			}
			if (this.worker) {
				if (typeof window !== "undefined" && !window.Worker) throw new Error("Web Worker is not supported");
				this.workerUrl = options === null || options === void 0 ? void 0 : options.workerUrl;
				result.autoSendHeartbeat = !this.worker;
			}
			return result;
		}
		/** @internal */
		async _reconnectAuth() {
			await this._waitForAuthIfNeeded();
			if (!this.isConnected()) this.connect();
		}
	};
	exports.default = RealtimeClient;
}));
// map-check/graph.js
var import_main = (/* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.WebSocketFactory = exports.REALTIME_CHANNEL_STATES = exports.REALTIME_SUBSCRIBE_STATES = exports.REALTIME_PRESENCE_LISTEN_EVENTS = exports.REALTIME_POSTGRES_CHANGES_LISTEN_EVENT = exports.REALTIME_LISTEN_TYPES = exports.postgresChangesFilter = exports.RealtimePostgresFilterBuilder = exports.RealtimeClient = exports.RealtimeChannel = exports.RealtimePresence = void 0;
	const tslib_1 = (init_tslib_es6(), __requireESM(tslib_es6_exports));
	exports.RealtimeClient = tslib_1.__importDefault(require_RealtimeClient()).default;
	const RealtimeChannel_1 = tslib_1.__importStar(require_RealtimeChannel());
	exports.RealtimeChannel = RealtimeChannel_1.default;
	Object.defineProperty(exports, "RealtimePostgresFilterBuilder", {
		enumerable: true,
		get: function() {
			return RealtimeChannel_1.RealtimePostgresFilterBuilder;
		}
	});
	Object.defineProperty(exports, "postgresChangesFilter", {
		enumerable: true,
		get: function() {
			return RealtimeChannel_1.postgresChangesFilter;
		}
	});
	Object.defineProperty(exports, "REALTIME_LISTEN_TYPES", {
		enumerable: true,
		get: function() {
			return RealtimeChannel_1.REALTIME_LISTEN_TYPES;
		}
	});
	Object.defineProperty(exports, "REALTIME_POSTGRES_CHANGES_LISTEN_EVENT", {
		enumerable: true,
		get: function() {
			return RealtimeChannel_1.REALTIME_POSTGRES_CHANGES_LISTEN_EVENT;
		}
	});
	Object.defineProperty(exports, "REALTIME_SUBSCRIBE_STATES", {
		enumerable: true,
		get: function() {
			return RealtimeChannel_1.REALTIME_SUBSCRIBE_STATES;
		}
	});
	Object.defineProperty(exports, "REALTIME_CHANNEL_STATES", {
		enumerable: true,
		get: function() {
			return RealtimeChannel_1.REALTIME_CHANNEL_STATES;
		}
	});
	const RealtimePresence_1 = tslib_1.__importStar(require_RealtimePresence());
	exports.RealtimePresence = RealtimePresence_1.default;
	Object.defineProperty(exports, "REALTIME_PRESENCE_LISTEN_EVENTS", {
		enumerable: true,
		get: function() {
			return RealtimePresence_1.REALTIME_PRESENCE_LISTEN_EVENTS;
		}
	});
	exports.WebSocketFactory = tslib_1.__importDefault(require_websocket_factory()).default;
})))();
function graph(buffer) {
	const view = new DataView(buffer), v = new Int32Array(buffer);
	for (let i = 0; i < v.length; i++) v[i] = view.getInt32(i * 4);
	let n = 0, count = 0, pos = 0;
	while (v[pos] !== -1) {
		n = Math.max(n, v[pos], v[pos + 1]);
		count++;
		pos += 7 + 2 * v[pos + 6];
	}
	const offsets = new Int32Array(count), head = new Int32Array(n + 1).fill(-1), next = new Int32Array(count * 2);
	const costs = new Float64Array(count * 2), parent = new Int32Array(count * 2);
	const blocked = /* @__PURE__ */ new Map();
	const strips = /* @__PURE__ */ new Map();
	pos = 0;
	for (let i = 0; i < count; i++) {
		let low = 1e400, high = -1e400;
		for (let j = pos + 7; j < pos + 7 + 2 * v[pos + 6]; j += 2) {
			low = Math.min(low, v[j]);
			high = Math.max(high, v[j]);
		}
		for (let k = Math.floor((low - 3e3) / 1e4); k <= Math.floor((high + 3e3) / 1e4); k++) {
			if (!strips.has(k)) strips.set(k, []);
			strips.get(k).push(i);
		}
		offsets[i] = pos;
		for (let dir = 0; dir < 2; dir++) {
			const node = v[pos + dir], id = i * 2 + dir;
			next[id] = head[node];
			head[node] = id;
		}
		pos += 7 + 2 * v[pos + 6];
	}
	for (pos++; pos < v.length; pos += 3) {
		const key = v[pos] * (n + 1) + v[pos + 1];
		if (!blocked.has(key)) blocked.set(key, /* @__PURE__ */ new Set());
		blocked.get(key).add(v[pos + 2]);
	}
	const y = (i) => 13 + v[i] * 1e-6, x = (i) => 100 + v[i + 1] * 1e-6;
	const point = (i) => ({
		lat: y(i),
		lng: x(i)
	});
	const d = (a, b) => Math.hypot((a.lat - b.lat) * 111e3, (a.lng - b.lng) * 108400);
	const cache = /* @__PURE__ */ new Map();
	let bike;
	function nearest(p, mode) {
		const key = [
			p.lat,
			p.lng,
			mode
		].join();
		if (cache.has(key)) return cache.get(key);
		let best = 300, match;
		for (const e of strips.get(Math.floor((p.lat - 13) * 100)) ?? []) {
			const i = offsets[e], end = i + 7 + 2 * v[i + 6];
			if (mode === 0 ? !bike[e * 2] && !bike[e * 2 + 1] : !v[i + mode] && !v[i + mode + 1]) continue;
			for (let j = i + 7; j < end - 2; j += 2) {
				const a = y(j), b = y(j + 2);
				if (p.lat < Math.min(a, b) - .003 || p.lat > Math.max(a, b) + .003) continue;
				const c = x(j), f = x(j + 2);
				if (p.lng < Math.min(c, f) - .003 || p.lng > Math.max(c, f) + .003) continue;
				const u = b - a, w = f - c;
				const t = Math.max(0, Math.min(1, ((p.lat - a) * u + (p.lng - c) * w) / (u * u + w * w || 1)));
				const q = {
					lat: a + t * u,
					lng: c + t * w
				}, gap = d(q, p);
				if (gap < best) {
					best = gap;
					match = {
						q,
						gap,
						e,
						j,
						t
					};
				}
			}
		}
		if (!match) throw Error("주변 도로 없음 · 위치 확인 필요");
		const start = offsets[match.e] + 7;
		let length = 0;
		for (let j = start; j < start + 2 * (v[start - 1] - 1); j += 2) {
			const part = d(point(j), point(j + 2));
			if (j === match.j) match.f = length + match.t * part;
			length += part;
		}
		match.f /= length || 1;
		if (cache.size >= 512) cache.delete(cache.keys().next().value);
		cache.set(key, match);
		return match;
	}
	function section(e, dir, from, to) {
		const i = offsets[e], start = i + 7, end = start + 2 * (v[i + 6] - 1);
		const out = [];
		if (from) out.push(from.q);
		for (let j = dir ? from?.j ?? end : from ? from.j + 2 : start; dir ? j >= (to ? to.j + 2 : start) : j <= (to?.j ?? end); j += dir ? -2 : 2) out.push(point(j));
		if (to) out.push(to.q);
		return out;
	}
	return ({ a, b, mode }, extra) => {
		if (mode === "motorcycle" && !bike) {
			if (!extra || extra.byteLength !== 12 + count * 4) throw Error("오토바이 도로 정보 미확인");
			const hdr = new DataView(extra);
			if (hdr.getUint32(0, true) !== 0x4d4f5431 || hdr.getUint32(4, true) !== buffer.byteLength || hdr.getUint32(8, true) !== count) throw Error("도로 데이터 버전 불일치");
			bike = new Uint16Array(extra, 12);
		}
		const m = mode === "walk" ? 4 : mode === "motorcycle" ? 0 : 2, s = nearest(a, m), t = nearest(b, m);
		const weight = m === 0 ? (id) => bike[id] : (id) => v[offsets[id >> 1] + m + (id & 1)];
		let min = 1e400, finish = -1, last = -1, path = [];
		if (s.e === t.e) {
			const dir = s.f > t.f ? 1 : 0, w = weight(2 * s.e + dir);
			if (w) {
				min = w * Math.abs(t.f - s.f);
				path = section(s.e, dir, s, t);
			}
		}
		costs.fill(1e400);
		const heap = [];
		function add(id, cost, prev) {
			if (cost >= costs[id] || cost >= min) return;
			costs[id] = cost;
			parent[id] = prev;
			let k = heap.length;
			while (k > 0) {
				const j = k - 1 >> 1;
				if (heap[j][0] <= cost) break;
				heap[k] = heap[j];
				k = j;
			}
			heap[k] = [cost, id];
		}
		for (let r = 0; r < 2; r++) {
			const id = 2 * s.e + r;
			if (weight(id)) add(id, weight(id) * (r ? s.f : 1 - s.f), -1);
		}
		while (heap.length) {
			const [cost, id] = heap[0], tail = heap.pop();
			if (heap.length) {
				let k = 0;
				while (k * 2 + 1 < heap.length) {
					let j = k * 2 + 1;
					if (j + 1 < heap.length && heap[j + 1][0] < heap[j][0]) j++;
					if (heap[j][0] >= tail[0]) break;
					heap[k] = heap[j];
					k = j;
				}
				heap[k] = tail;
			}
			if (cost >= min) break;
			if (cost !== costs[id]) continue;
			const e = id >> 1, node = v[offsets[e] + 1 - (id & 1)], banned = m !== 4 && blocked.get(e * (n + 1) + node);
			for (let h = head[node]; h !== -1; h = next[h]) {
				const w = weight(h);
				if (!w || banned && banned.has(h >> 1)) continue;
				const entry = cost + (m !== 4 && h >> 1 === e ? 600 : 0);
				if (h >> 1 === t.e) {
					const total = entry + w * (h & 1 ? 1 - t.f : t.f);
					if (total < min) {
						min = total;
						finish = id;
						last = h;
					}
				}
				add(h, entry + w, id);
			}
		}
		if (finish >= 0) {
			const chain = [];
			for (let h = finish; h !== -1; h = parent[h]) chain.push(h);
			path = [];
			for (const h of chain.reverse()) path.push(...section(h >> 1, h & 1, parent[h] === -1 ? s : null, null));
			path.push(...section(t.e, last & 1, null, t));
		}
		if (!Number.isFinite(min)) throw Error("연결 가능한 도로 미확인");
		let meters = 0;
		for (let i = 1; i < path.length; i++) meters += d(path[i - 1], path[i]);
		if (m === 4 && meters > 4 * d(a, b) + 300) throw Error("과도한 우회 · 건널목 확인 필요");
		if (meters < 1) throw Error("입구 위치 확인 필요");
		return {
			path,
			meters: Math.round(meters),
			seconds: Math.ceil(min / 10),
			snap: Math.ceil(Math.max(s.gap, t.gap))
		};
	};
}
// node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
	const numericValues = Object.values(entries).filter((v) => typeof v === "number");
	return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
}
function joinValues(array, separator = "|") {
	return array.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
	if (typeof value === "bigint") return value.toString();
	return value;
}
var Cached = class {
	constructor(getter) {
		this._getter = getter;
		this._value = void 0;
	}
	get value() {
		const getter = this._getter;
		if (getter !== void 0) {
			this._value = getter();
			this._getter = void 0;
		}
		return this._value;
	}
};
function cached(getter) {
	return new Cached(getter);
}
function nullish(input) {
	return input === null || input === void 0;
}
function cleanRegex(source) {
	const start = source.startsWith("^") ? 1 : 0;
	const end = source.endsWith("$") ? source.length - 1 : source.length;
	return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
	const ratio = val / step;
	const roundedRatio = Math.round(ratio);
	const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
	if (Math.abs(ratio - roundedRatio) < tolerance) return 0;
	return ratio - roundedRatio;
}
function assignProp(target, prop, value) {
	Object.defineProperty(target, prop, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
}
/**
* Whichever object a def's `shape` currently answers from: the one the caller passed until the first read, the frozen copy after it.
*
* Its keys and descriptors read without invoking anything, which is what lets a discriminated union check its discriminator, and the cycle walk read a shape, without resolving a getter that references the schema being constructed. A def that answers `shape` from an accessor of its own has none.
*/
function rawShape(def) {
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
	return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
	Object.defineProperty(target, key, {
		get() {
			const value = getter();
			assignProp(this, key, value);
			return value;
		},
		enumerable: true,
		configurable: true
	});
}
function putProp(target, key, value) {
	if (key in target) assignProp(target, key, value);
	else target[key] = value;
}
/**
* Copies `keys` of `source`'s shape onto `target`, each value passed through `wrap`.
*
* A key the source has resolved is copied through now, so the derived shape states it outright and nothing has to resolve it to learn what it holds. A key the source still defers stays deferred, and reads back through the source's own `shape`, so it resolves once and both shapes get that one schema.
*/
function mirrorShape(target, source, keys, wrap) {
	const raw = sourceShape(source);
	for (const key of keys) {
		const desc = Object.getOwnPropertyDescriptor(raw, key);
		if (!desc.enumerable) continue;
		if (desc.get) deferProp(target, key, () => {
			const value = source._zod.def.shape[key];
			return wrap ? wrap(value, key) : value;
		});
		else putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
	}
}
function mirrorProps(target, source) {
	for (const key of Reflect.ownKeys(source)) {
		const desc = Object.getOwnPropertyDescriptor(source, key);
		if (!desc.enumerable) continue;
		if (desc.get) deferProp(target, key, () => source[key]);
		else putProp(target, key, desc.value);
	}
}
function mergeDefs(...defs) {
	const mergedDescriptors = {};
	for (const def of defs) {
		const descriptors = Object.getOwnPropertyDescriptors(def);
		Object.assign(mergedDescriptors, descriptors);
	}
	return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
	return JSON.stringify(str);
}
const captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
	return typeof data === "object" && data !== null && !Array.isArray(data);
}
const allowsEval = /* @__PURE__*/ cached(() => {
	if (globalConfig.jitless) return false;
	if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) return false;
	try {
		new Function("");
		return true;
	} catch (_) {
		return false;
	}
});
function isPlainObject(o) {
	if (isObject(o) === false) return false;
	const ctor = o.constructor;
	if (ctor === void 0) return true;
	if (typeof ctor !== "function") return true;
	const prot = ctor.prototype;
	if (isObject(prot) === false) return false;
	if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) return false;
	return true;
}
function shallowClone(o) {
	if (isPlainObject(o)) return { ...o };
	if (Array.isArray(o)) return [...o];
	if (o instanceof Map) return new Map(o);
	if (o instanceof Set) return new Set(o);
	return o;
}
const propertyKeyTypes = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function escapeRegex(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
	const cl = new inst._zod.constr(def ?? inst._zod.def);
	if (!def || params?.parent) cl._zod.parent = inst;
	return cl;
}
function normalizeParams(_params) {
	const params = _params;
	if (!params) return {};
	if (typeof params === "string") return { error: () => params };
	if (params?.message !== void 0) {
		if (params?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
		params.error = params.message;
	}
	delete params.message;
	if (typeof params.error === "string") return {
		...params,
		error: () => params.error
	};
	return params;
}
function stringifyPrimitive(value) {
	if (typeof value === "bigint") return value.toString() + "n";
	if (typeof value === "string") return `"${value}"`;
	return `${value}`;
}
function optionalKeys(shape) {
	return Object.keys(shape).filter((k) => {
		return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
	});
}
const NUMBER_FORMAT_RANGES = /*@__PURE__*/ (() => ({
	safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
	int32: [-0x80000000, 0x7fffffff],
	uint32: [0, 0xffffffff],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
const BIGINT_FORMAT_RANGES = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
	const newShape = {};
	mirrorShape(newShape, schema, maskedKeys(schema, mask));
	return clone(schema, mergeDefs(currDef, {
		shape: newShape,
		checks: []
	}));
}
function maskedKeys(schema, mask) {
	const raw = sourceShape(schema);
	const keys = [];
	for (const key of Reflect.ownKeys(mask)) {
		if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) throw new Error(`Unrecognized key: "${String(key)}"`);
		if (mask[key]) keys.push(key);
	}
	return keys;
}
function omit(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
	const omitted = new Set(maskedKeys(schema, mask));
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
	return clone(schema, mergeDefs(currDef, {
		shape: newShape,
		checks: []
	}));
}
function extend(schema, shape) {
	if (!isPlainObject(shape)) throw new Error("Invalid input to extend: expected a plain object");
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) {
		const existingShape = sourceShape(schema);
		for (const key of Reflect.ownKeys(shape)) if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
	mirrorProps(newShape, shape);
	return newShape;
}
function safeExtend(schema, shape) {
	if (!isPlainObject(shape)) throw new Error("Invalid input to safeExtend: expected a plain object");
	return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
	if (!b?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (a._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	const newShape = {};
	mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
	mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
	return clone(a, mergeDefs(a._zod.def, {
		shape: newShape,
		get catchall() {
			return b._zod.def.catchall;
		},
		checks: b._zod.def.checks ?? []
	}));
}
function partial(Class, schema, mask, name = "partial") {
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({
		type: "optional",
		innerType: value
	})));
	return clone(schema, mergeDefs(schema._zod.def, {
		shape: newShape,
		checks: []
	}));
}
function required(Class, schema, mask) {
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({
		type: "nonoptional",
		innerType: value
	}));
	return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue !== true) return true;
	return false;
}
function explicitlyAborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue === false) return true;
	return false;
}
function prefixIssues(path, issues) {
	return issues.map((iss) => {
		var _a;
		(_a = iss).path ?? (_a.path = []);
		iss.path.unshift(path);
		return iss;
	});
}
function unwrapMessage(message) {
	return typeof message === "string" ? message : message?.message;
}
/** The leading size checks of `defChecks` that set an upper bound, each paired with it. */
function sizeCaps(defChecks) {
	const caps = [];
	for (const ch of defChecks ?? []) {
		const d = ch._zod.def;
		if (!/_(length|size)$|_equals$/.test(d.check)) break;
		const max = d.maximum ?? d.length ?? d.size;
		if (max >= 0) caps.push([max, ch]);
	}
	return caps;
}
function attachSchema(issues, start, inst) {
	var _a;
	for (let i = start; i < issues.length; i++) (_a = issues[i]).schema ?? (_a.schema = inst);
}
function finalizeIssue(iss, ctx, config) {
	var _a;
	const traits = iss.inst?._zod?.traits;
	if (traits?.has("$ZodType")) {
		if (traits.has("$ZodCheck")) (_a = iss).schema ?? (_a.schema = iss.inst);
		else iss.schema = iss.inst;
	}
	const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
	const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
	const full = {};
	for (const k of Object.keys(iss)) {
		if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__") continue;
		full[k] = iss[k];
	}
	full.path ?? (full.path = []);
	full.message = message;
	if (ctx?.reportInput) full.input = iss.input;
	return full;
}
const highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
	const units = str.length;
	if (!highSurrogate.test(str)) return units;
	let count = units;
	for (let i = 0; i < units - 1; i++) if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
		count--;
		i++;
	}
	return count;
}
function getLengthableOrigin(input) {
	if (Array.isArray(input)) return "array";
	if (typeof input === "string") return "string";
	return "unknown";
}
function parsedType(data) {
	const t = typeof data;
	switch (t) {
		case "number": return Number.isNaN(data) ? "nan" : "number";
		case "object": {
			if (data === null) return "null";
			if (Array.isArray(data)) return "array";
			const obj = data;
			if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) return obj.constructor.name;
		}
	}
	return t;
}
function issue(...args) {
	const [iss, input, inst] = args;
	if (typeof iss === "string") return {
		message: iss,
		code: "custom",
		input,
		inst
	};
	return { ...iss };
}
/**
* Installs a trait's members on its prototype. Each value builds that member for the instance on first read; the built value shadows the accessor as an own property, so a detached `const { parse } = schema` keeps working.
*
* Call this from a `proto` initializer, which runs once per prototype — never per instance.
*/
function members(proto, table) {
	for (const key in table) {
		const desc = Object.getOwnPropertyDescriptor(table, key);
		if (desc.get) Object.defineProperty(proto, key, {
			...desc,
			enumerable: false
		});
		else defineBound(proto, key, desc.value);
	}
}
/** Shadows a prototype member with an own value, so a getter that builds from the instance runs once. */
function own(inst, key, value, enumerable = true) {
	Object.defineProperty(inst, key, {
		configurable: true,
		writable: true,
		enumerable,
		value
	});
	return value;
}
/** Like {@link own}, for a member that was never an own data property and has to stay out of `Object.keys`. */
function hide(inst, key, value) {
	return own(inst, key, value, false);
}
/** Adds members a table derives from the instance: each builds on first read and shadows as own data, and assignment shadows the same way, as when these were own properties. */
/* @__NO_SIDE_EFFECTS__ */
function derived(computes, table) {
	for (const key in computes) {
		const compute = computes[key];
		Object.defineProperty(table, key, {
			configurable: true,
			enumerable: true,
			get() {
				return own(this, key, compute(this));
			},
			set(value) {
				own(this, key, value);
			}
		});
	}
	return table;
}
function defineBound(proto, key, fn) {
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			return this == null ? fn : own(this, key, fn.bind(this));
		},
		set(value) {
			own(this, key, value);
		}
	});
}
/** Returns the prototype to install on, or `undefined` if this group is already installed on it. */
function claim(inst, sentinel) {
	const proto = Object.getPrototypeOf(inst);
	return sentinel in proto ? void 0 : proto;
}
let installing;
let broke = false;
const breaker = {
	configurable: true,
	get() {
		broke = true;
	}
};
/**
* Installs a lazily-derived internal on the `_zod` prototype of `inst`'s
* constructor, computed from the internals object itself and cached there on
* first read. One accessor per constructor rather than one per instance.
*/
function defineLazyInternal(inst, key, compute) {
	const proto = Object.getPrototypeOf(inst._zod);
	if (key in proto && installing !== inst._zod) {
		installing = void 0;
		return;
	}
	installing = inst._zod;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			Object.defineProperty(this, key, breaker);
			const outer = broke;
			broke = false;
			try {
				const value = compute(this);
				if (broke) delete this[key];
				else Object.defineProperty(this, key, {
					configurable: true,
					writable: true,
					value
				});
				broke = broke || outer;
				return value;
			} catch (err) {
				delete this[key];
				broke = broke || outer;
				throw err;
			}
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				value
			});
		}
	});
}
/**
* Installs `key` on `inst`'s prototype, computed by `make` on first read and cached there as an own
* data property. One accessor per constructor rather than one per instance, because an own accessor
* puts every instance after the first into v8 dictionary mode. The key doubles as the sentinel.
*/
function installLazyProp(inst, key, make, enumerable) {
	const proto = claim(inst, key);
	if (!proto) return;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			const desc = {
				configurable: true,
				writable: true,
				enumerable,
				value: void 0
			};
			Object.defineProperty(this, key, desc);
			desc.value = make(this);
			Object.defineProperty(this, key, desc);
			return desc.value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				enumerable,
				value
			});
		}
	});
}
/** Marks the thunk `_catch` synthesises for a constant catch value. `Function.length` cannot tell that thunk from a user callback — rest and defaulted parameters both report arity 0 — and a user callback reads `ctx.error`, whose issues only finalize correctly against the caller's per-parse error map. Provenance can say what arity cannot. A plain string key rather than `Symbol.for`, whose call at module scope no bundler can prove pure — the same shape that anchored `urlCanParse` into every build. */
const CONSTANT_CATCH = "~constantCatch";
/** Wraps a constant catch value in a thunk tagged with {@link CONSTANT_CATCH}. */
function constantCatch(value) {
	const fn = () => value;
	fn[CONSTANT_CATCH] = true;
	return fn;
}
// node_modules/zod/v4/core/core.js
var _a$1;
const _zodDesc = {
	value: void 0,
	enumerable: false
};
let _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
	const E = _E;
	if (E) {
		const saved = E.stackTraceLimit;
		if (typeof saved === "number") {
			try {
				E.stackTraceLimit = 0;
			} catch {
				_E = null;
				return new Definition();
			}
			try {
				return new Definition();
			} finally {
				E.stackTraceLimit = saved;
			}
		}
	}
	return new Definition();
}
/* @__NO_SIDE_EFFECTS__ */
function $constructor(name, initializer, proto, params) {
	function Internals(def) {
		this.def = def;
		this.constr = _;
		this.traits = /* @__PURE__ */ new Set();
	}
	Internals.prototype = {};
	const protoMembers = proto;
	const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
	function init(inst, def) {
		if (!inst._zod) {
			_zodDesc.value = new Internals(def);
			try {
				Object.defineProperty(inst, "_zod", _zodDesc);
			} finally {
				_zodDesc.value = void 0;
			}
		} else if (inst._zod.traits.has(name)) return;
		inst._zod.traits.add(name);
		initializer(inst, def);
		if (initialized) {
			const own = Object.getPrototypeOf(inst);
			const ctorProto = inst._zod.constr.prototype;
			let up = own;
			while (up && up !== ctorProto) up = Object.getPrototypeOf(up);
			const target = up ?? own;
			if (!initialized.has(target)) {
				initialized.add(target);
				members(target, protoMembers);
			}
		}
		const proto = _.prototype;
		for (const k in proto) {
			if (!Object.prototype.hasOwnProperty.call(proto, k)) continue;
			if (!(k in inst)) inst[k] = proto[k].bind(inst);
		}
	}
	const Parent = params?.Parent ?? Object;
	class Definition extends Parent {}
	Object.defineProperty(Definition, "name", { value: name });
	function _(def) {
		const inst = params?.Parent ? newError(Definition) : this;
		init(inst, def);
		const deferred = inst._zod.deferred;
		if (deferred) {
			for (const fn of deferred) fn();
			inst._zod.deferred = void 0;
		}
		const pp = globalThis.__zod_globalConfig?.postProcessor;
		if (pp) pp(inst);
		return inst;
	}
	Object.defineProperty(_, "init", { value: init });
	Object.defineProperty(_, Symbol.hasInstance, { value: (inst) => {
		if (params?.Parent && inst instanceof params.Parent) return true;
		return inst?._zod?.traits?.has(name);
	} });
	Object.defineProperty(_, "name", { value: name });
	return _;
}
var $ZodAsyncError = class extends Error {
	constructor() {
		super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
	}
};
var $ZodEncodeError = class extends Error {
	constructor(name) {
		super(`Encountered unidirectional transform during encode: ${name}`);
		this.name = "ZodEncodeError";
	}
};
(_a$1 = globalThis).__zod_globalConfig ?? (_a$1.__zod_globalConfig = {});
const globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
	if (newConfig) Object.assign(globalConfig, newConfig);
	return globalConfig;
}
// node_modules/zod/v4/core/errors.js
function _getMessage() {
	const internals = this._zod;
	internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
	return internals.message;
}
function _setMessage(value) {
	this._zod.message = value;
}
const _messageDesc = {
	get: _getMessage,
	set: _setMessage,
	enumerable: true,
	configurable: true
};
const _issuesDesc = {
	value: void 0,
	enumerable: false
};
const _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
const initializer$1 = (inst, def) => {
	inst.name = "$ZodError";
	_issuesDesc.value = def;
	Object.defineProperty(inst, "issues", _issuesDesc);
	_issuesDesc.value = void 0;
	Object.defineProperty(inst, "message", _messageDesc);
	const proto = Object.getPrototypeOf(inst);
	if (!_installedToString.has(proto)) {
		_installedToString.add(proto);
		Object.defineProperty(proto, "toString", {
			configurable: true,
			enumerable: false,
			get() {
				const value = () => this.message;
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
				return value;
			},
			set(value) {
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
			}
		});
	}
};
const $ZodError = /* @__PURE__ */ $constructor("$ZodError", initializer$1);
/** Get-or-create `obj[key]` as an own data property. A path segment naming an inherited member
* ("toString", "constructor") would otherwise read through to the prototype, and assigning
* "__proto__" would hit the setter instead of creating a key. */
function node(obj, key, make) {
	if (!Object.prototype.hasOwnProperty.call(obj, key)) {
		if (key === "__proto__") Object.defineProperty(obj, key, {
			value: make(),
			writable: true,
			enumerable: true,
			configurable: true
		});
		else obj[key] = make();
	}
	return obj[key];
}
function flattenError(error, mapper = (issue) => issue.message) {
	const fieldErrors = {};
	const formErrors = [];
	for (const sub of error.issues) if (sub.path.length > 0) node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
	else formErrors.push(mapper(sub));
	return {
		formErrors,
		fieldErrors
	};
}
function formatError(error, mapper = (issue) => issue.message) {
	const fieldErrors = { _errors: [] };
	const processError = (error, path = []) => {
		for (const issue of error.issues) if (issue.code === "invalid_union" && issue.errors.length) issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
		else if (issue.code === "invalid_key") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else if (issue.code === "invalid_element") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else {
			const fullpath = [...path, ...issue.path];
			if (fullpath.length === 0) fieldErrors._errors.push(mapper(issue));
			else {
				let curr = fieldErrors;
				let i = 0;
				while (i < fullpath.length) {
					const el = fullpath[i];
					const terminal = i === fullpath.length - 1;
					if (el === "_errors") {
						if (terminal) curr._errors.push(mapper(issue));
						i++;
						continue;
					}
					if (!Object.prototype.hasOwnProperty.call(curr, el)) Object.defineProperty(curr, el, {
						value: { _errors: [] },
						enumerable: true,
						writable: true,
						configurable: true
					});
					const node = curr[el];
					if (terminal) node._errors.push(mapper(issue));
					curr = node;
					i++;
				}
			}
		}
	};
	processError(error);
	return fieldErrors;
}
// node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
	return {
		callee: params?.callee ?? callee,
		Err: params?.Err
	};
}
const _parse = (_Err) => {
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: false
		} : { async: false };
		const result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) throw new $ZodAsyncError();
		if (result.issues.length) {
			const e = new ((_params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, _params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
const _parseAsync = (_Err) => {
	const fn = async (schema, value, _ctx, params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: true
		} : { async: true };
		let result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) result = await result;
		if (result.issues.length) {
			const e = new ((params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
const _safeParse = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: false
	} : { async: false };
	const result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length ? failure(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
function failure(Err, issues, ctx) {
	let error;
	return {
		success: false,
		get error() {
			if (!error) {
				error = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
				issues = void 0;
				ctx = void 0;
			}
			return error;
		},
		set error(e) {
			error = e;
			issues = void 0;
			ctx = void 0;
		}
	};
}
const _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true
	} : { async: true };
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length ? failure(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
const COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
const COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
const validate = ((schema, value, _ctx) => {
	const validator = schema._zod.bag.validator;
	if (validator !== void 0) {
		if (validator(value) !== COMPILE_INVALID) return true;
		if (validator.definite === true && _ctx === void 0) return false;
	}
	return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
	const ctx = _ctx ? {
		..._ctx,
		async: false,
		abortEarly: true
	} : {
		async: false,
		abortEarly: true
	};
	const fallbackRun = schema._zod.bag.fallbackRun;
	let result;
	if (fallbackRun) {
		ctx[COMPILE_FALLBACK] = true;
		result = fallbackRun({
			value,
			issues: []
		}, ctx);
	} else result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length === 0;
}
const validateAsync$1 = async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true,
		abortEarly: true
	} : {
		async: true,
		abortEarly: true
	};
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length === 0;
};
const _encode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return parse(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _decode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		return parse(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _encodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _decodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _safeEncode = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParse(_Err)(schema, value, ctx);
};
const _safeDecode = (_Err) => (schema, value, _ctx) => {
	return _safeParse(_Err)(schema, value, _ctx);
};
const _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParseAsync(_Err)(schema, value, ctx);
};
const _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
	return _safeParseAsync(_Err)(schema, value, _ctx);
};
const number$1 = /^-?\d+(?:\.\d+)?$/;
// node_modules/zod/v4/core/checks.js
const $ZodCheck = /*@__PURE__*/ $constructor("$ZodCheck", (inst, def) => {
	var _a;
	inst._zod ?? (inst._zod = {});
	inst._zod.def = def;
	(_a = inst._zod).onattach ?? (_a.onattach = []);
});
/** Default `when` for length-based checks: run only on non-nullish values with a `length`. */
const _whenHasLength = (payload) => {
	const val = payload.value;
	return !nullish(val) && val.length !== void 0;
};
const numericOriginMap = {
	number: "number",
	bigint: "bigint",
	object: "date"
};
const $ZodCheckLessThan = /*@__PURE__*/ $constructor("$ZodCheckLessThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value <= def.value : payload.value < def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_big",
			maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckGreaterThan = /*@__PURE__*/ $constructor("$ZodCheckGreaterThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value >= def.value : payload.value > def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_small",
			minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMultipleOf = /*@__PURE__*/ $constructor("$ZodCheckMultipleOf", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		if (typeof payload.value !== typeof def.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
		if (typeof payload.value === "bigint" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0) return;
		payload.issues.push({
			origin: typeof payload.value,
			code: "not_multiple_of",
			divisor: def.value,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckNumberFormat = /*@__PURE__*/ $constructor("$ZodCheckNumberFormat", (inst, def) => {
	$ZodCheck.init(inst, def);
	def.format = def.format || "float64";
	const isInt = def.format?.includes("int");
	const origin = isInt ? "int" : "number";
	const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
	inst._zod.check = (payload) => {
		const input = payload.value;
		if (isInt) {
			if (!Number.isInteger(input)) {
				payload.issues.push({
					expected: origin,
					format: def.format,
					code: "invalid_type",
					continue: false,
					input,
					inst
				});
				return;
			}
			if (!Number.isSafeInteger(input)) {
				if (input > 0) payload.issues.push({
					input,
					code: "too_big",
					maximum: Number.MAX_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				else payload.issues.push({
					input,
					code: "too_small",
					minimum: Number.MIN_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				return;
			}
		}
		if (input < minimum) payload.issues.push({
			origin: "number",
			input,
			code: "too_small",
			minimum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
		if (input > maximum) payload.issues.push({
			origin: "number",
			input,
			code: "too_big",
			maximum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMaxLength = /*@__PURE__*/ $constructor("$ZodCheckMaxLength", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units > def.maximum ? codePointLength(input) : units) <= def.maximum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_big",
			maximum: def.maximum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMinLength = /*@__PURE__*/ $constructor("$ZodCheckMinLength", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units) >= def.minimum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_small",
			minimum: def.minimum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckLengthEquals = /*@__PURE__*/ $constructor("$ZodCheckLengthEquals", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
		if (length === def.length) return;
		const origin = getLengthableOrigin(input);
		const tooBig = length > def.length;
		payload.issues.push({
			origin,
			...tooBig ? {
				code: "too_big",
				maximum: def.length
			} : {
				code: "too_small",
				minimum: def.length
			},
			inclusive: true,
			exact: true,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckOverwrite = /*@__PURE__*/ $constructor("$ZodCheckOverwrite", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		payload.value = def.tx(payload.value);
	};
});
// node_modules/zod/v4/core/doc.js
var Doc = class {
	constructor(args = [], closed = {}) {
		this.content = [];
		this.indent = 0;
		this.args = args;
		this.closed = closed;
	}
	indented(fn) {
		this.indent += 1;
		try {
			fn(this);
		} finally {
			this.indent -= 1;
		}
	}
	write(arg) {
		if (typeof arg === "function") {
			arg(this, { execution: "sync" });
			arg(this, { execution: "async" });
			return;
		}
		const lines = arg.split("\n").filter((x) => x);
		const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
		const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
		for (const line of dedented) this.content.push(line);
	}
	compile() {
		const F = Function;
		const content = this?.content ?? [``];
		return new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${content.join("\n")}\n};`)(...Object.values(this.closed));
	}
};
// node_modules/zod/v4/core/versions.js
const version = {
	major: 4,
	minor: 6,
	patch: 7
};
// node_modules/zod/v4/core/schemas.js
const $ZodType = /*@__PURE__*/ $constructor("$ZodType", (inst, def) => {
	var _a;
	inst ?? (inst = {});
	inst._zod.def = def;
	inst._zod.bag = inst._zod.bag || {};
	inst._zod.version = version;
	const defChecks = inst._zod.def.checks;
	const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
	for (const ch of checks) for (const fn of ch._zod.onattach) fn(inst);
	if (checks.length === 0) {
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred?.push(() => {
			inst._zod.run = inst._zod.parse;
		});
	} else {
		const runChecks = (payload, checks, ctx) => {
			if (payload.memo) return payload;
			let isAborted = aborted(payload);
			let asyncResult;
			for (const ch of checks) {
				if (ch._zod.def.when) {
					if (explicitlyAborted(payload)) continue;
					if (!ch._zod.def.when(payload)) continue;
				} else if (isAborted) continue;
				const currLen = payload.issues.length;
				const _ = ch._zod.check(payload);
				if (_ instanceof Promise && ctx?.async === false) throw new $ZodAsyncError();
				if (asyncResult || _ instanceof Promise) asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
					await _;
					if (payload.issues.length === currLen) return;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				});
				else {
					if (payload.issues.length === currLen) continue;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				}
			}
			if (asyncResult) return asyncResult.then(() => {
				return payload;
			});
			return payload;
		};
		const handleCanaryResult = (canary, payload, ctx) => {
			if (aborted(canary)) {
				canary.aborted = true;
				return canary;
			}
			const checkResult = runChecks(payload, checks, ctx);
			if (checkResult instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
			}
			return inst._zod.parse(checkResult, ctx);
		};
		inst._zod.run = (payload, ctx) => {
			if (ctx.skipChecks) return inst._zod.parse(payload, ctx);
			if (ctx.direction === "backward") {
				const canary = inst._zod.parse({
					value: payload.value,
					issues: []
				}, {
					...ctx,
					skipChecks: true
				});
				if (canary instanceof Promise) return canary.then((canary) => {
					return handleCanaryResult(canary, payload, ctx);
				});
				return handleCanaryResult(canary, payload, ctx);
			}
			const result = inst._zod.parse(payload, ctx);
			if (result instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return result.then((result) => runChecks(result, checks, ctx));
			}
			return runChecks(result, checks, ctx);
		};
	}
}, {
	get "~standard"() {
		return hide(this, "~standard", standardProps(this));
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	}
});
/** The Standard Schema surface for `inst`. Shared so wrappers can extend it without forcing it. */
const toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync(inst, value) {
	const ctx = { async: true };
	return toStandardResult(await inst._zod.run({
		value,
		issues: []
	}, ctx), ctx);
}
function standardProps(inst) {
	return {
		validate: (value) => {
			const ctx = { async: false };
			try {
				const r = inst._zod.run({
					value,
					issues: []
				}, ctx);
				if (!(r instanceof Promise)) return toStandardResult(r, ctx);
			} catch (_) {}
			return validateAsync(inst, value);
		},
		vendor: "zod",
		version: 1
	};
}
const $ZodNumber = /*@__PURE__*/ $constructor("$ZodNumber", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = number$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Number(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) return payload;
		const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
		payload.issues.push({
			expected: "number",
			code: "invalid_type",
			input,
			inst,
			...received ? { received } : {}
		});
		return payload;
	};
});
const $ZodNumberFormat = /*@__PURE__*/ $constructor("$ZodNumberFormat", (inst, def) => {
	$ZodCheckNumberFormat.init(inst, def);
	$ZodNumber.init(inst, def);
});
const $ZodUnknown = /*@__PURE__*/ $constructor("$ZodUnknown", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload) => payload;
});
const $ZodNever = /*@__PURE__*/ $constructor("$ZodNever", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _ctx) => {
		payload.issues.push({
			expected: "never",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
function capSize(inst, size) {
	const caps = sizeCaps(inst._zod.def.checks);
	if (!caps.length) return;
	const cap = Math.min(...caps.map((c) => c[0]));
	const parse = inst._zod.parse;
	inst._zod.parse = (payload, ctx) => {
		const n = size(payload.value);
		if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
			for (const [max, ch] of sizeCaps(inst._zod.def.checks)) if (n > max && ch._zod.def.when(payload)) {
				const start = payload.issues.length;
				ch._zod.check(payload);
				payload.issues[start].continue = false;
				attachSchema(payload.issues, start, inst);
				return payload;
			}
		}
		return parse(payload, ctx);
	};
}
const arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
	if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));
	final.value[index] = result.value;
}
const $ZodArray = /*@__PURE__*/ $constructor("$ZodArray", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				expected: "array",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
		const proms = [];
		const abortEarly = ctx?.abortEarly;
		for (let i = 0; i < input.length; i++) {
			const item = input[i];
			const result = def.element._zod.run({
				value: item,
				issues: []
			}, ctx);
			if (result instanceof Promise) proms.push(result.then((result) => handleArrayResult(result, payload, i)));
			else {
				handleArrayResult(result, payload, i);
				if (abortEarly && result.issues.length !== 0 && aborted(result)) break;
			}
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
	capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
	const isPresent = key in input;
	const isOptionalOut = optout === "optional";
	if (!isPresent && isOptionalOut && optin === "optional") return;
	if (result.issues.length) {
		if (optin !== void 0 && isOptionalOut && !isPresent) return;
		final.issues.push(...prefixIssues(key, result.issues));
	}
	if (!isPresent && optin === void 0) {
		if (!result.issues.length) final.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [key]
		});
		return;
	}
	if (result.value === void 0) {
		if (isPresent || optin === "defaulted" && !isOptionalOut) final.value[key] = void 0;
	} else final.value[key] = result.value;
}
const NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
	const keys = Object.keys(def.shape);
	const ownSymbols = Object.getOwnPropertySymbols(def.shape);
	const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
	const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
	for (const k of allKeys) if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
	const okeys = optionalKeys(def.shape);
	return {
		...def,
		allKeys,
		symbolKeys,
		keySet: new Set(keys),
		numKeys: keys.length,
		optionalKeys: new Set(okeys)
	};
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
	const unrecognized = [];
	const keySet = def.keySet;
	const _catchall = def.catchall._zod;
	const t = _catchall.def.type;
	const optin = _catchall.optin;
	const optout = _catchall.optout;
	let seen = 0;
	for (const key in input) {
		if (abortEarly && payload.issues.length !== seen) {
			if (aborted(payload, seen)) break;
			seen = payload.issues.length;
		}
		if (keySet.has(key)) continue;
		if (key === "__proto__") {
			if (t === "never") unrecognized.push(key);
			continue;
		}
		if (t === "never") {
			unrecognized.push(key);
			continue;
		}
		const r = _catchall.run({
			value: input[key],
			issues: []
		}, ctx);
		if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
		else handlePropertyResult(r, payload, key, input, optin, optout);
	}
	if (unrecognized.length) payload.issues.push({
		code: "unrecognized_keys",
		keys: unrecognized,
		input,
		inst,
		continue: true
	});
	if (!proms.length) return payload;
	return Promise.all(proms).then(() => {
		return payload;
	});
}
const $ZodObject = /*@__PURE__*/ $constructor("$ZodObject", (inst, def) => {
	$ZodType.init(inst, def);
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	const sh = desc?.get ? desc.get.raw : def.shape ?? {};
	if (sh) {
		const get = () => {
			const newSh = { ...sh };
			Object.defineProperty(def, "shape", { value: newSh });
			get.raw = newSh;
			return newSh;
		};
		get.raw = sh;
		Object.defineProperty(def, "shape", { get });
	}
	const _normalized = cached(() => normalizeDef(def));
	defineLazyInternal(inst, "propValues", (zod) => {
		const shape = zod.def.shape;
		const propValues = {};
		for (const key in shape) {
			const field = shape[key]._zod;
			if (field.values) {
				if (!Object.prototype.hasOwnProperty.call(propValues, key)) assignProp(propValues, key, /* @__PURE__ */ new Set());
				for (const v of field.values) propValues[key].add(v);
				if (field.optin !== void 0) propValues[key].add(void 0);
			}
		}
		return propValues;
	});
	const isObject$1 = isObject;
	const catchall = def.catchall;
	let value;
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject$1(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
		const proms = [];
		const shape = value.shape;
		const abortEarly = ctx?.abortEarly;
		let seen = payload.issues.length;
		for (const key of value.allKeys) {
			if (abortEarly && payload.issues.length !== seen) {
				if (aborted(payload, seen)) break;
				seen = payload.issues.length;
			}
			if (key === "__proto__") continue;
			const el = shape[key];
			const optin = el._zod.optin;
			const optout = el._zod.optout;
			const r = el._zod.run({
				value: input[key],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
			else handlePropertyResult(r, payload, key, input, optin, optout);
		}
		if (!catchall) return proms.length ? Promise.all(proms).then(() => payload) : payload;
		return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
	};
});
const $ZodObjectJIT = /*@__PURE__*/ $constructor("$ZodObjectJIT", (inst, def) => {
	$ZodObject.init(inst, def);
	const superParse = inst._zod.parse;
	const _normalized = cached(() => normalizeDef(def));
	const memo = globalConfig.memoizer;
	const generateFastpass = (shape) => {
		const normalized = _normalized.value;
		const syms = normalized.symbolKeys;
		const doc = new Doc(["payload", "ctx"], {
			shape,
			inst,
			memo,
			syms
		});
		const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
		const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		doc.write(`const input = payload.value;`);
		const ids = Object.create(null);
		let counter = 0;
		for (const key of normalized.allKeys) ids[key] = `key_${counter++}`;
		doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
		for (const key of normalized.allKeys) {
			if (key === "__proto__") continue;
			const id = ids[key];
			const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
			const isPresent = `${k} in input`;
			const schema = shape[key];
			const optin = schema?._zod?.optin;
			const isOptionalIn = optin !== void 0;
			const isOptionalOut = schema?._zod?.optout === "optional";
			doc.write(`const ${id} = ${parseStr(k)};`);
			if (isOptionalIn && isOptionalOut) {
				const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
				doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
			} else if (!isOptionalIn) doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
			else {
				doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
				if (optin === "defaulted") doc.write(`newResult[${k}] = ${id}.value;`);
				else doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
			}
		}
		doc.write(`payload.value = newResult;`);
		doc.write(`return payload;`);
		return doc.compile();
	};
	let fastpass;
	const isObject$2 = isObject;
	const jit = !globalConfig.jitless;
	const fastEnabled = jit && allowsEval.value;
	const catchall = def.catchall;
	let value;
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject$2(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
			if (!fastpass) fastpass = generateFastpass(def.shape);
			payload = fastpass(payload, ctx);
			if (!catchall) return payload;
			return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
		}
		return superParse(payload, ctx);
	};
});
function handleUnionResults(results, final, inst, ctx) {
	for (const result of results) if (result.issues.length === 0) {
		final.value = result.value;
		return final;
	}
	const nonaborted = results.filter((r) => !aborted(r));
	if (nonaborted.length === 1) {
		final.value = nonaborted[0].value;
		return nonaborted[0];
	}
	final.issues.push({
		code: "invalid_union",
		input: final.value,
		inst,
		errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
	});
	return final;
}
const $ZodUnion = /*@__PURE__*/ $constructor("$ZodUnion", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
	defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
	defineLazyInternal(inst, "values", (zod) => {
		if (zod.def.options.every((o) => o._zod.values)) return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		if (zod.def.options.every((o) => o._zod.pattern)) {
			const patterns = zod.def.options.map((o) => o._zod.pattern);
			return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
		}
	});
	const first = def.options.length === 1 ? def.options[0]._zod.run : null;
	inst._zod.parse = (payload, ctx) => {
		if (first) return first(payload, ctx);
		let async = false;
		const results = [];
		for (const option of def.options) {
			const result = option._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) {
				results.push(result);
				async = true;
			} else {
				if (result.issues.length === 0) return result;
				results.push(result);
			}
		}
		if (!async) return handleUnionResults(results, payload, inst, ctx);
		return Promise.all(results).then((results) => {
			return handleUnionResults(results, payload, inst, ctx);
		});
	};
});
const $ZodIntersection = /*@__PURE__*/ $constructor("$ZodIntersection", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		const left = def.left._zod.run({
			value: input,
			issues: []
		}, ctx);
		const right = def.right._zod.run({
			value: input,
			issues: []
		}, ctx);
		if (left instanceof Promise || right instanceof Promise) return Promise.all([left, right]).then(([left, right]) => {
			return handleIntersectionResults(payload, left, right);
		});
		return handleIntersectionResults(payload, left, right);
	};
});
function mergeValues(a, b) {
	if (a === b) return {
		valid: true,
		data: a
	};
	if (a instanceof Date && b instanceof Date && +a === +b) return {
		valid: true,
		data: a
	};
	if (isPlainObject(a) && isPlainObject(b)) {
		const bKeys = Object.keys(b);
		const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
		const newObj = {
			...a,
			...b
		};
		if (Object.prototype.hasOwnProperty.call(newObj, "__proto__")) delete newObj.__proto__;
		for (const key of sharedKeys) {
			if (key === "__proto__") continue;
			const sharedValue = mergeValues(a[key], b[key]);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
			};
			newObj[key] = sharedValue.data;
		}
		return {
			valid: true,
			data: newObj
		};
	}
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return {
			valid: false,
			mergeErrorPath: []
		};
		const newArray = [];
		for (let index = 0; index < a.length; index++) {
			const sharedValue = mergeValues(a[index], b[index]);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
			};
			newArray.push(sharedValue.data);
		}
		return {
			valid: true,
			data: newArray
		};
	}
	return {
		valid: false,
		mergeErrorPath: []
	};
}
function handleIntersectionResults(result, left, right) {
	const unrecKeys = /* @__PURE__ */ new Map();
	let unrecIssue;
	const keyIssues = /* @__PURE__ */ new Map();
	const collect = (iss, side) => {
		let keys;
		if (iss.code === "unrecognized_keys" && !iss.path?.length) {
			unrecIssue ?? (unrecIssue = iss);
			keys = iss.keys;
		} else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
			const k = String(iss.path[0]);
			if (!keyIssues.has(k)) keyIssues.set(k, iss);
			keys = [k];
		} else return false;
		for (const k of keys) {
			if (!unrecKeys.has(k)) unrecKeys.set(k, {});
			unrecKeys.get(k)[side] = true;
		}
		return true;
	};
	for (const iss of left.issues) if (!collect(iss, "l")) result.issues.push(iss);
	for (const iss of right.issues) if (!collect(iss, "r")) result.issues.push(iss);
	const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
	if (bothKeys.length) {
		const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
		if (aggregated.length) result.issues.push({
			...unrecIssue,
			keys: aggregated
		});
		for (const k of bothKeys) if (!aggregated.includes(k) && keyIssues.has(k)) result.issues.push(keyIssues.get(k));
	}
	const merged = mergeValues(left.value, right.value);
	if (!merged.valid) {
		if (aborted(result)) return result;
		throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
	}
	result.value = merged.data;
	return result;
}
const $ZodTuple = /*@__PURE__*/ $constructor("$ZodTuple", (inst, def) => {
	$ZodType.init(inst, def);
	const items = def.items;
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				input,
				inst,
				expected: "tuple",
				code: "invalid_type"
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, [], ctx) : [];
		const proms = [];
		const optinStart = getTupleOptStart(items, "optin");
		const optoutStart = getTupleOptStart(items, "optout");
		if (!def.rest) {
			if (input.length < optinStart) {
				payload.issues.push({
					code: "too_small",
					minimum: optinStart,
					inclusive: true,
					input,
					inst,
					origin: "array"
				});
				return payload;
			}
			if (input.length > items.length) payload.issues.push({
				code: "too_big",
				maximum: items.length,
				inclusive: true,
				input,
				inst,
				origin: "array"
			});
		}
		const itemResults = new Array(items.length);
		const abortEarly = def.rest ? ctx?.abortEarly : void 0;
		let itemAborted = false;
		for (let i = 0; i < items.length; i++) {
			const r = items[i]._zod.run({
				value: input[i],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((rr) => {
				itemResults[i] = rr;
			}));
			else {
				itemResults[i] = r;
				if (abortEarly && !itemAborted && r.issues.length) itemAborted = aborted(r);
			}
		}
		if (def.rest && !itemAborted) {
			let i = items.length - 1;
			const rest = input.slice(items.length);
			let seen = payload.issues.length;
			for (const el of rest) {
				if (abortEarly && payload.issues.length !== seen) {
					if (aborted(payload, seen)) break;
					seen = payload.issues.length;
				}
				i++;
				const result = def.rest._zod.run({
					value: el,
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((r) => handleTupleResult(r, payload, i)));
				else handleTupleResult(result, payload, i);
			}
		}
		if (proms.length) return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
		return handleTupleResults(itemResults, payload, items, input, optoutStart);
	};
});
function getTupleOptStart(items, key) {
	for (let i = items.length - 1; i >= 0; i--) if (!(key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional")) return i + 1;
	return 0;
}
function handleTupleResult(result, final, index) {
	if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));
	final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
	for (let i = 0; i < items.length; i++) {
		const r = itemResults[i];
		const isPresent = i < input.length;
		if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
			final.value.length = i;
			break;
		}
		if (r.issues.length) {
			if (!isPresent && i >= optoutStart) {
				final.value.length = i;
				break;
			}
			final.issues.push(...prefixIssues(i, r.issues));
		}
		final.value[i] = r.value;
	}
	for (let i = final.value.length - 1; i >= input.length; i--) if (items[i]._zod.optout === "optional" && final.value[i] === void 0) final.value.length = i;
	else break;
	return final;
}
const $ZodEnum = /*@__PURE__*/ $constructor("$ZodEnum", (inst, def) => {
	$ZodType.init(inst, def);
	const values = getEnumValues(def.entries);
	const valuesSet = new Set(values);
	inst._zod.values = valuesSet;
	defineLazyInternal(inst, "pattern", (zod) => {
		const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
		return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (valuesSet.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values,
			input,
			inst
		});
		return payload;
	};
});
const $ZodTransform = /*@__PURE__*/ $constructor("$ZodTransform", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "optional";
	globalConfig.memoizer?.guard(inst);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		const _out = def.transform(payload.value, payload);
		if (ctx.async) return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output) => {
			payload.value = output;
			return payload;
		});
		if (_out instanceof Promise) throw new $ZodAsyncError();
		payload.value = _out;
		return payload;
	};
});
function handleOptionalResult(payload, result) {
	payload.value = result.issues.length ? void 0 : result.value;
	return payload;
}
const $ZodOptional = /*@__PURE__*/ $constructor("$ZodOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	inst._zod.optout = "optional";
	defineLazyInternal(inst, "values", (zod) => {
		const values = zod.def.innerType._zod.values;
		return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === void 0) {
			if (def.innerType._zod.optin !== "defaulted") return payload;
			const result = def.innerType._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) return result.then((result) => handleOptionalResult(payload, result));
			return handleOptionalResult(payload, result);
		}
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodExactOptional = /*@__PURE__*/ $constructor("$ZodExactOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
	inst._zod.parse = (payload, ctx) => {
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodNullable = /*@__PURE__*/ $constructor("$ZodNullable", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
	});
	defineLazyInternal(inst, "values", (zod) => {
		return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === null) return payload;
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodDefault = /*@__PURE__*/ $constructor("$ZodDefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) {
			payload.value = def.defaultValue;
			/**
			* $ZodDefault returns the default value immediately in forward direction.
			* It doesn't pass the default value into the validator ("prefault"). There's no reason to pass the default value through validation. The validity of the default is enforced by TypeScript statically. Otherwise, it's the responsibility of the user to ensure the default is valid. In the case of pipes with divergent in/out types, you can specify the default on the `in` schema of your ZodPipe to set a "prefault" for the pipe.   */
			return payload;
		}
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleDefaultResult(result, def));
		return handleDefaultResult(result, def);
	};
});
function handleDefaultResult(payload, def) {
	if (payload.value === void 0) payload.value = def.defaultValue;
	return payload;
}
const $ZodPrefault = /*@__PURE__*/ $constructor("$ZodPrefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) payload.value = def.defaultValue;
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodNonOptional = /*@__PURE__*/ $constructor("$ZodNonOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => {
		const v = zod.def.innerType._zod.values;
		return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleNonOptionalResult(result, inst));
		return handleNonOptionalResult(result, inst);
	};
});
function handleNonOptionalResult(payload, inst) {
	if (!payload.issues.length && payload.value === void 0) payload.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: payload.value,
		inst
	});
	return payload;
}
function handleCatchResult(payload, result, def, ctx) {
	if (!result.issues.length) {
		payload.value = result.value;
		if (result.memo) payload.memo = true;
		return payload;
	}
	payload.value = def.catchValue({
		...result,
		value: payload.value,
		error: { issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())) },
		input: payload.value
	});
	return payload;
}
const $ZodCatch = /*@__PURE__*/ $constructor("$ZodCatch", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run({
			value: payload.value,
			issues: []
		}, ctx);
		if (result instanceof Promise) return result.then((result) => handleCatchResult(payload, result, def, ctx));
		return handleCatchResult(payload, result, def, ctx);
	};
});
const $ZodPipe = /*@__PURE__*/ $constructor("$ZodPipe", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") {
			const right = def.out._zod.run(payload, ctx);
			if (right instanceof Promise) return right.then((right) => handlePipeResult(right, def.in, ctx));
			return handlePipeResult(right, def.in, ctx);
		}
		const left = def.in._zod.run(payload, ctx);
		if (left instanceof Promise) return left.then((left) => handlePipeResult(left, def.out, ctx));
		return handlePipeResult(left, def.out, ctx);
	};
});
function handlePipeResult(left, next, ctx) {
	if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
		left.aborted = true;
		return left;
	}
	return next._zod.run({
		value: left.value,
		issues: left.issues
	}, ctx);
}
const $ZodReadonly = /*@__PURE__*/ $constructor("$ZodReadonly", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then(handleReadonlyResult);
		return handleReadonlyResult(result);
	};
});
function handleReadonlyResult(payload) {
	if (!payload.memo) payload.value = Object.freeze(payload.value);
	return payload;
}
const $ZodCustom = /*@__PURE__*/ $constructor("$ZodCustom", (inst, def) => {
	$ZodCheck.init(inst, def);
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _) => {
		return payload;
	};
	inst._zod.check = (payload) => {
		const input = payload.value;
		const r = def.fn(input);
		if (r instanceof Promise) return r.then((r) => handleRefineResult(r, payload, input, inst));
		handleRefineResult(r, payload, input, inst);
	};
});
function handleRefineResult(result, payload, input, inst) {
	if (!result) {
		const _iss = {
			code: "custom",
			input,
			inst,
			path: [...inst._zod.def.path ?? []],
			continue: !inst._zod.def.abort
		};
		if (inst._zod.def.params) _iss.params = inst._zod.def.params;
		payload.issues.push(issue(_iss));
	}
}
// node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
	constructor() {
		super(`Cannot parse a reference cycle that closes through a transform`);
		this.name = "ZodCyclicError";
	}
};
/** Keyed off the context object every schema in one parse call already shares. */
const STATE = "~memo";
const NO_ISSUES = [];
function isRef(value) {
	return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
	return issues.map((iss) => iss.path ? {
		...iss,
		path: iss.path.slice()
	} : { ...iss });
}
const recursive = /*@__PURE__*/ new WeakMap();
/** What the walk established, in order of certainty: ordered so the strongest answer among children wins. */
const NONE = 0;
const ASSUMED = 1;
const PROVEN = 2;
/** Whether this schema's subtree contains a cycle, so one parse can re-enter it. */
function isRecursive(inst, stack, resolve) {
	const cached = recursive.get(inst);
	if (cached !== void 0) return cached ? PROVEN : NONE;
	if (stack.has(inst)) return PROVEN;
	stack.add(inst);
	let result = NONE;
	const check = (child) => {
		if (result !== PROVEN && child?._zod) {
			const answer = isRecursive(child, stack, resolve);
			if (answer > result) result = answer;
		}
	};
	const shape = (sh, spread) => {
		let answer = NONE;
		for (const key of Reflect.ownKeys(sh)) {
			const desc = Object.getOwnPropertyDescriptor(sh, key);
			if (spread && !desc.enumerable) continue;
			const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
			if (child > answer) answer = child;
		}
		return answer;
	};
	const merge = (answer) => {
		if (answer > result) result = answer;
	};
	const def = inst._zod.def;
	switch (def.type) {
		case "object": {
			const raw = rawShape(def);
			merge(raw ? shape(raw, true) : ASSUMED);
			check(def.catchall);
			break;
		}
		case "array":
			check(def.element);
			break;
		case "tuple":
			for (const el of def.items) check(el);
			check(def.rest);
			break;
		case "record":
		case "map":
			check(def.keyType);
			check(def.valueType);
			break;
		case "set":
			check(def.valueType);
			break;
		case "union":
			for (const el of def.options) check(el);
			break;
		case "intersection":
			check(def.left);
			check(def.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			check(def.innerType);
			break;
		case "pipe":
			check(def.in);
			check(def.out);
			break;
		case "function":
			check(def.input);
			check(def.output);
			break;
		case "lazy": {
			const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : void 0);
			merge(inner ? isRecursive(inner, stack, false) : ASSUMED);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (const key in def) {
			const desc = Object.getOwnPropertyDescriptor(def, key);
			if (!desc || desc.get) continue;
			const value = desc.value;
			if (!value || typeof value !== "object") continue;
			if (value._zod) check(value);
			else if (Array.isArray(value)) for (const el of value) check(el);
		}
	}
	stack.delete(inst);
	return settle(inst, result);
}
/** An assumed answer must not outlive the resolution that settles it, so only a certain one is cached. */
function settle(inst, answer) {
	if (answer !== ASSUMED) recursive.set(inst, answer === PROVEN);
	return answer;
}
function bucketFor(state, inst) {
	let bucket = state.buckets.get(inst);
	if (!bucket) {
		bucket = /* @__PURE__ */ new WeakMap();
		state.buckets.set(inst, bucket);
	}
	return bucket;
}
let handoff;
const open = [];
const memo = {
	alloc(_inst, payload, empty) {
		const bucket = handoff;
		if (!bucket) return empty;
		handoff = void 0;
		const entry = {
			value: empty,
			issues: null
		};
		bucket.set(payload.value, entry);
		open.push(entry);
		return empty;
	},
	guard(inst) {
		var _a;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value)) throw new $ZodCyclicError();
				return base(payload, ctx);
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	},
	attach(inst) {
		var _a;
		let isRecursiveInst;
		let rechecked = false;
		let lastCtx;
		let lastBucket;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (isRecursiveInst === void 0) {
					const walked = isRecursive(inst, /* @__PURE__ */ new Set(), false);
					if (walked === NONE) {
						inst._zod.parse = base;
						if (inst._zod.run === wrapped) inst._zod.run = base;
						return base(payload, ctx);
					}
					if (walked === PROVEN || rechecked) isRecursiveInst = true;
					else rechecked = true;
				}
				const input = payload.value;
				if (!isRef(input)) return base(payload, ctx);
				let state = ctx[STATE];
				if (!state) {
					state = {
						buckets: /* @__PURE__ */ new WeakMap(),
						backEdges: void 0
					};
					ctx[STATE] = state;
				}
				let bucket;
				if (lastCtx === ctx) bucket = lastBucket;
				else {
					bucket = bucketFor(state, inst);
					lastCtx = ctx;
					lastBucket = bucket;
				}
				const hit = bucket.get(input);
				if (hit) {
					payload.value = hit.value;
					if (hit.issues) {
						if (hit.issues.length) payload.issues.push(...cloneIssues(hit.issues));
					} else {
						payload.memo = true;
						state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet());
						state.backEdges.add(hit.value);
					}
					return payload;
				}
				handoff = bucket;
				const depth = open.length;
				const result = base(payload, ctx);
				handoff = void 0;
				const entry = open.length > depth ? open.pop() : void 0;
				if (result instanceof Promise) return result.then((r) => {
					if (entry) entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
					return r;
				});
				if (entry) entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
				return result;
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	}
};
/** The memoizer that gives containers cycle support. `zod` installs it by default; `zod/mini` opts in with `config({ memoizer: memoizer() })`. */
function memoizer() {
	return memo;
}
/** Whether this value is a node a back-edge resolved to before it finished. */
function isBackEdge(ctx, value) {
	const backEdges = ctx[STATE]?.backEdges;
	return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}
// node_modules/zod/v4/locales/en.js
const error = () => {
	const Sizable = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function getSizing(origin) {
		return Sizable[origin] ?? null;
	}
	const FormatDictionary = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	};
	const TypeDictionary = { nan: "NaN" };
	function getTypeName(type, input) {
		if (type === "number" && typeof input === "number" && !Number.isFinite(input)) return String(input);
		return TypeDictionary[type] ?? type;
	}
	return (issue) => {
		switch (issue.code) {
			case "invalid_type": return `Invalid input: expected ${getTypeName(issue.expected)}, received ${getTypeName(parsedType(issue.input), issue.input)}`;
			case "invalid_value":
				if (issue.values.length === 1) return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;
				return `Invalid option: expected one of ${joinValues(issue.values, "|")}`;
			case "too_big": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
				return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
			}
			case "too_small": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
				return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
			}
			case "invalid_format": {
				const _issue = issue;
				if (_issue.format === "starts_with") return `Invalid string: must start with "${_issue.prefix}"`;
				if (_issue.format === "ends_with") return `Invalid string: must end with "${_issue.suffix}"`;
				if (_issue.format === "includes") return `Invalid string: must include "${_issue.includes}"`;
				if (_issue.format === "regex") return `Invalid string: must match pattern ${_issue.pattern}`;
				return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${issue.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues(issue.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${issue.origin}`;
			case "invalid_union":
				if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) return `Invalid discriminator value. Expected ${issue.options.map((o) => `'${o}'`).join(" | ")}`;
				if (issue.inclusive === false) return "Invalid input: more than one option matched";
				return "Invalid input";
			case "invalid_element": return `Invalid value in ${issue.origin}`;
			default: return `Invalid input`;
		}
	};
};
function en_default() {
	return { localeError: error() };
}
// node_modules/zod/v4/core/registries.js
var _a;
var $ZodRegistry = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
	}
	add(schema, ..._meta) {
		const meta = _meta[0];
		this._map.set(schema, meta);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.set(meta.id, schema);
		return this;
	}
	clear() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
		return this;
	}
	remove(schema) {
		const meta = this._map.get(schema);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.delete(meta.id);
		this._map.delete(schema);
		return this;
	}
	get(schema) {
		const p = schema._zod.parent;
		if (p) {
			const pm = { ...this.get(p) ?? {} };
			delete pm.id;
			const f = {
				...pm,
				...this._map.get(schema)
			};
			return Object.keys(f).length ? f : void 0;
		}
		return this._map.get(schema);
	}
	has(schema) {
		return this._map.has(schema);
	}
};
function registry() {
	return new $ZodRegistry();
}
(_a = globalThis).__zod_globalRegistry ?? (_a.__zod_globalRegistry = registry());
const globalRegistry = globalThis.__zod_globalRegistry;
// node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
	if (def.checks) def.checks = [...def.checks];
	return def;
}
// @__NO_SIDE_EFFECTS__
function _number(Class, params) {
	return new Class(snapshotChecks({
		type: "number",
		checks: [],
		...normalizeParams(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _int(Class, params) {
	return new Class({
		type: "number",
		check: "number_format",
		abort: false,
		format: "safeint",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class) {
	return new Class({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function _never(Class, params) {
	return new Class({
		type: "never",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
	return new $ZodCheckMultipleOf({
		check: "multiple_of",
		...normalizeParams(params),
		value
	});
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
	return new $ZodCheckMaxLength({
		check: "max_length",
		...normalizeParams(params),
		maximum
	});
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
	return new $ZodCheckMinLength({
		check: "min_length",
		...normalizeParams(params),
		minimum
	});
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
	return new $ZodCheckLengthEquals({
		check: "length_equals",
		...normalizeParams(params),
		length
	});
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
	return new $ZodCheckOverwrite({
		check: "overwrite",
		tx
	});
}
// @__NO_SIDE_EFFECTS__
function _array(Class, element, params) {
	return new Class({
		type: "array",
		element,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _refine(Class, fn, _params) {
	return new Class({
		type: "custom",
		check: "custom",
		fn,
		...normalizeParams(_params)
	});
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
	const ch = /* @__PURE__ */ _check((payload) => {
		payload.addIssue = (issue$2) => {
			if (typeof issue$2 === "string") payload.issues.push(issue(issue$2, payload.value, ch._zod.def));
			else {
				const _issue = issue$2;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = ch);
				_issue.continue ?? (_issue.continue = !ch._zod.def.abort);
				payload.issues.push(issue(_issue));
			}
		};
		return fn(payload.value, payload);
	}, params);
	return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
	const ch = new $ZodCheck({
		check: "custom",
		...normalizeParams(params)
	});
	ch._zod.check = fn;
	return ch;
}
// node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
	for (const source of sources) for (const key of Reflect.ownKeys(source)) if (Object.prototype.propertyIsEnumerable.call(source, key)) assignProp(target, key, source[key]);
	return target;
}
function initializeContext(params) {
	let target = params?.target ?? "draft-2020-12";
	if (target === "draft-4") target = "draft-04";
	if (target === "draft-7") target = "draft-07";
	return {
		processors: params.processors ?? {},
		metadataRegistry: params?.metadata ?? globalRegistry,
		target,
		unrepresentable: params?.unrepresentable ?? "throw",
		override: params?.override ?? (() => {}),
		io: params?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: params?.cycles ?? "ref",
		reused: params?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: params?.external ?? void 0
	};
}
/**
* Applies the `unrepresentable` setting at a site that has no JSON Schema equivalent. Throws
* `message` unless the setting (or the handler's return value) says otherwise. Returns `true` if a
* custom JSON Schema was written into `json`, in which case the caller must not write its own.
*/
function handleUnrepresentable(schema, ctx, json, params, message) {
	const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({
		zodSchema: schema,
		path: params.path,
		message
	}) : ctx.unrepresentable;
	if (result === "any") return false;
	if (result === void 0 || result === "throw") throw new Error(message);
	Object.assign(json, result);
	return true;
}
function processSchema(schema, ctx, _params = {
	path: [],
	schemaPath: []
}) {
	var _a;
	const def = schema._zod.def;
	const seen = ctx.seen.get(schema);
	if (seen) {
		seen.count++;
		if (_params.schemaPath.includes(schema)) seen.cycle = _params.path;
		return seen.schema;
	}
	const result = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: _params.path
	};
	ctx.seen.set(schema, result);
	ctx.sharedDefsExtractedFor = void 0;
	ctx.sharedEmitDoneFor = void 0;
	const overrideSchema = schema._zod.toJSONSchema?.();
	if (overrideSchema) result.schema = overrideSchema;
	else {
		const params = {
			..._params,
			schemaPath: [..._params.schemaPath, schema],
			path: _params.path
		};
		if (schema._zod.processJSONSchema) schema._zod.processJSONSchema(ctx, result.schema, params);
		else {
			const _json = result.schema;
			const processor = ctx.processors[def.type];
			if (!processor) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
			processor(schema, ctx, _json, params);
		}
		const parent = schema._zod.parent;
		if (parent) {
			if (!result.ref) result.ref = parent;
			processSchema(parent, ctx, params);
			ctx.seen.get(parent).isParent = true;
		}
	}
	const meta = ctx.metadataRegistry.get(schema);
	if (meta) assignProps(result.schema, meta);
	if (ctx.io === "input" && isTransforming(schema)) {
		delete result.schema.examples;
		delete result.schema.default;
	}
	if (ctx.io === "input" && "_prefault" in result.schema) (_a = result.schema).default ?? (_a.default = result.schema._prefault);
	delete result.schema._prefault;
	return ctx.seen.get(schema).schema;
}
function encodeJSONPointerSegment(segment) {
	return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external) return;
	const idToSchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.entries()) {
		const id = ctx.metadataRegistry.get(entry[0])?.id;
		if (id) {
			const existing = idToSchema.get(id);
			if (existing && existing !== entry[0]) throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			idToSchema.set(id, entry[0]);
		}
	}
	const makeURI = (entry) => {
		const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
		if (ctx.external) {
			const externalId = ctx.external.registry.get(entry[0])?.id;
			const uriGenerator = ctx.external.uri ?? ((id) => id);
			if (externalId) return { ref: uriGenerator(externalId) };
			const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
			entry[1].defId = id;
			return {
				defId: id,
				ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}`
			};
		}
		const uriPrefix = `#`;
		const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
		if (entry[1] === root && !entry[1].schema.id) return { ref: uriPrefix };
		const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
		return {
			defId,
			ref: defUriPrefix + encodeJSONPointerSegment(defId)
		};
	};
	const extractToDef = (entry) => {
		if (entry[1].schema.$ref) return;
		const seen = entry[1];
		const { ref, defId } = makeURI(entry);
		seen.def = { ...seen.schema };
		if (defId) seen.defId = defId;
		const schema = seen.schema;
		for (const key in schema) delete schema[key];
		schema.$ref = ref;
	};
	if (ctx.cycles === "throw") for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.cycle) throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (schema === entry[0]) {
			extractToDef(entry);
			continue;
		}
		if (ctx.external) {
			const ext = ctx.external.registry.get(entry[0])?.id;
			if (schema !== entry[0] && ext) {
				extractToDef(entry);
				continue;
			}
		}
		if (ctx.metadataRegistry.get(entry[0])?.id) {
			extractToDef(entry);
			continue;
		}
		if (seen.cycle) {
			extractToDef(entry);
			continue;
		}
		if (seen.count > 1) {
			if (ctx.reused === "ref") extractToDef(entry);
		}
	}
	if (ctx.external) ctx.sharedDefsExtractedFor = ctx.external;
}
/** Rewrites `anyOf: [{type: "a"}, {type: "b"}]` to `type: ["a", "b"]`, which every JSON Schema draft treats as equivalent and most consumers render far better for the nullable case. Only branches that are a bare type assertion qualify — anything carrying a constraint, `$ref`, `const` or metadata is left alone. Runs after `flattenRef`, so a branch an override decorated or `$defs` extraction turned into a `$ref` is no longer bare and correctly stays in `anyOf`. `oneOf` is excluded: `integer` and `number` overlap, so "exactly one" and "at least one" are not the same there. OpenAPI 3.0 is excluded: its `type` must be a single string. */
function compactTypeUnion(schema) {
	const options = schema.anyOf;
	if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0) return;
	const types = [];
	for (const option of options) {
		if (!option || typeof option !== "object") return;
		compactTypeUnion(option);
		const keys = Object.keys(option);
		if (keys.length !== 1 || keys[0] !== "type") return;
		const type = option.type;
		for (const member of Array.isArray(type) ? type : [type]) {
			if (typeof member !== "string") return;
			if (!types.includes(member)) types.push(member);
		}
	}
	delete schema.anyOf;
	schema.type = types.length === 1 ? types[0] : types;
}
/** Keywords `foldIntersection` knows how to combine. Anything else — `$ref`, `patternProperties`,
* an annotation like `description` — makes a member unfoldable, so a constraint this does not
* understand leaves the `allOf` alone instead of being silently dropped or misattributed. */
const FOLDABLE_KEYS = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]);
const UNION_KEYS = ["oneOf", "anyOf"];
/** A member's constraint on a key it does not declare itself. A `catchall` states one; `false`, an absent `additionalProperties`, and the empty schema a loose object emits state nothing. */
function undeclaredConstraint(member) {
	const extra = member.additionalProperties;
	if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null) return null;
	return Object.keys(extra).length ? extra : null;
}
/** Combines object members into the single object they describe together, or returns `null` if any of them carries a keyword outside {@link FOLDABLE_KEYS}. */
function foldObjects(members) {
	const objects = [];
	for (const member of members) {
		if (typeof member !== "object" || member.type !== "object") return null;
		for (const key in member) if (!FOLDABLE_KEYS.has(key)) return null;
		objects.push(member);
	}
	const properties = {};
	const required = /* @__PURE__ */ new Set();
	for (const object of objects) {
		for (const key in object.properties) {
			if (Object.prototype.hasOwnProperty.call(properties, key)) continue;
			const parts = [];
			for (const other of objects) {
				const part = other.properties?.[key] ?? undeclaredConstraint(other);
				if (part === null || part === void 0) continue;
				if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part))) parts.push(part);
			}
			assignProp(properties, key, parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts });
		}
		for (const key of object.required ?? []) required.add(key);
	}
	const folded = {
		type: "object",
		properties
	};
	if (required.size) folded.required = [...required];
	if (objects.every((object) => object.additionalProperties === false)) folded.additionalProperties = false;
	else {
		const constraints = [];
		for (const object of objects) {
			const constraint = undeclaredConstraint(object);
			if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint))) constraints.push(constraint);
		}
		if (constraints.length === 1) folded.additionalProperties = constraints[0];
		else if (constraints.length > 1) folded.additionalProperties = { allOf: constraints };
	}
	return folded;
}
/** `additionalProperties` in an `allOf` member sees only that member's own `properties`, so two
* closed object members reject each other's keys and the schema validates nothing. Zod's parser
* pools the key sets instead — `handleIntersectionResults` reports a key as unrecognized only when
* *every* side rejects it — so the emitted schema has to pool them too, and folding the members
* into one object is the encoding that says so on every target.
*
* This runs from `finalize`, after `extractDefs`, which is what keeps it clear of the `$ref`
* machinery: a member extracted into `$defs` is already a `$ref` by now and declines to fold, so it
* keeps its reference and its own closedness rather than being inlined as a stale copy. */
function foldIntersection(json) {
	const allOf = json.allOf;
	if (!Array.isArray(allOf) || allOf.length < 2) return;
	for (const key of FOLDABLE_KEYS) if (key in json) return;
	const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
	let folded = null;
	if (!unions.length) folded = foldObjects(allOf);
	else {
		const union = unions[0];
		const keyword = UNION_KEYS.find((k) => Array.isArray(union[k]));
		if (Object.keys(union).length !== 1) return;
		const rest = allOf.filter((m) => m !== union);
		const branches = union[keyword].map((branch) => foldObjects([...rest, branch]));
		if (branches.some((b) => !b)) return;
		folded = { [keyword]: branches };
	}
	if (!folded) return;
	delete json.allOf;
	assignProps(json, folded);
}
function finalize(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	const flattenRef = (zodSchema) => {
		const seen = ctx.seen.get(zodSchema);
		if (seen.ref === null) return;
		const schema = seen.def ?? seen.schema;
		const _cached = { ...schema };
		const ref = seen.ref;
		seen.ref = null;
		if (ref) {
			flattenRef(ref);
			const refSeen = ctx.seen.get(ref);
			const refSchema = refSeen.schema;
			if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
				schema.allOf = schema.allOf ?? [];
				schema.allOf.push(refSchema);
			} else assignProps(schema, refSchema);
			assignProps(schema, _cached);
			if (zodSchema._zod.parent === ref) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (!(key in _cached)) delete schema[key];
			}
			if (refSchema.$ref && refSeen.def) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) delete schema[key];
			}
		}
		const parent = zodSchema._zod.parent;
		if (parent && parent !== ref) {
			flattenRef(parent);
			const parentSeen = ctx.seen.get(parent);
			if (parentSeen?.schema.$ref) {
				schema.$ref = parentSeen.schema.$ref;
				if (parentSeen.def) for (const key in schema) {
					if (key === "$ref" || key === "allOf") continue;
					if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) delete schema[key];
				}
			}
		}
		ctx.override({
			zodSchema,
			jsonSchema: schema,
			path: seen.path ?? []
		});
	};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
		for (const entry of [...ctx.seen.entries()].reverse()) flattenRef(entry[0]);
		if (ctx.target !== "openapi-3.0") for (const entry of ctx.seen.entries()) compactTypeUnion(entry[1].def ?? entry[1].schema);
		for (const rewrite of ctx.deferred) rewrite();
		if (ctx.intersections.length) {
			const carriers = /* @__PURE__ */ new Map();
			for (const seen of ctx.seen.values()) for (const json of [seen.schema, seen.def]) {
				const allOf = json?.allOf;
				if (!Array.isArray(allOf)) continue;
				const existing = carriers.get(allOf);
				if (existing) existing.push(json);
				else carriers.set(allOf, [json]);
			}
			for (const allOf of ctx.intersections) for (const json of carriers.get(allOf) ?? []) foldIntersection(json);
		}
	}
	const result = {};
	if (ctx.target === "draft-2020-12") result.$schema = "https://json-schema.org/draft/2020-12/schema";
	else if (ctx.target === "draft-07") result.$schema = "http://json-schema.org/draft-07/schema#";
	else if (ctx.target === "draft-04") result.$schema = "http://json-schema.org/draft-04/schema#";
	else ctx.target;
	if (ctx.external?.uri) {
		const id = ctx.external.registry.get(schema)?.id;
		if (!id) throw new Error("Schema is missing an `id` property");
		result.$id = ctx.external.uri(id);
	}
	assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
	const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
	if (rootMetaId !== void 0 && result.id === rootMetaId) delete result.id;
	const defs = ctx.external?.defs ?? {};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.def && seen.defId) {
			if (seen.def.id === seen.defId) delete seen.def.id;
			assignProp(defs, seen.defId, seen.def);
		}
	}
	if (ctx.external) ctx.sharedEmitDoneFor = ctx.external;
	if (ctx.external) {} else if (Object.keys(defs).length > 0) {
		if (ctx.target === "draft-2020-12") result.$defs = defs;
		else result.definitions = defs;
	}
	try {
		const finalized = JSON.parse(JSON.stringify(result));
		Object.defineProperty(finalized, "~standard", {
			value: {
				...schema["~standard"],
				jsonSchema: {
					input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
					output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
				}
			},
			enumerable: false,
			writable: false
		});
		return finalized;
	} catch (_err) {
		throw new Error("Error converting schema to JSON.");
	}
}
function isTransforming(_schema, _ctx) {
	const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
	if (ctx.seen.has(_schema)) return false;
	ctx.seen.add(_schema);
	const def = _schema._zod.def;
	if (def.type === "transform") return true;
	if (def.type === "array") return isTransforming(def.element, ctx);
	if (def.type === "set") return isTransforming(def.valueType, ctx);
	if (def.type === "lazy") return isTransforming(def.getter(), ctx);
	if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") return isTransforming(def.innerType, ctx);
	if (def.type === "intersection") return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
	if (def.type === "record" || def.type === "map") return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
	if (def.type === "pipe") {
		if (_schema._zod.traits.has("$ZodCodec")) return true;
		return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
	}
	if (def.type === "object") {
		for (const key in def.shape) if (isTransforming(def.shape[key], ctx)) return true;
		return false;
	}
	if (def.type === "union") {
		for (const option of def.options) if (isTransforming(option, ctx)) return true;
		return false;
	}
	if (def.type === "tuple") {
		for (const item of def.items) if (isTransforming(item, ctx)) return true;
		if (def.rest && isTransforming(def.rest, ctx)) return true;
		return false;
	}
	return false;
}
/**
* Creates a toJSONSchema method for a schema instance.
* This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
*/
const createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
	const ctx = initializeContext({
		...params,
		processors
	});
	processSchema(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
const createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
	const { libraryOptions, target } = params ?? {};
	const ctx = initializeContext({
		...libraryOptions ?? {},
		target,
		io,
		processors
	});
	processSchema(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
// node_modules/zod/v4/core/json-schema-processors.js
const narrowMin = (agg, key, value) => {
	if (agg[key] === void 0 || value > agg[key]) agg[key] = value;
};
const narrowMax = (agg, key, value) => {
	if (agg[key] === void 0 || value < agg[key]) agg[key] = value;
};
const narrowBoth = (agg, value) => {
	narrowMin(agg, "minimum", value);
	narrowMax(agg, "maximum", value);
};
const addDivisor = (agg, value) => {
	agg.multipleOf ?? (agg.multipleOf = []);
	if (!agg.multipleOf.includes(value)) agg.multipleOf.push(value);
};
const addPattern = (agg, pattern) => {
	agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set());
	agg.patterns.add(pattern);
};
const intersectMime = (agg, mime) => {
	agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
const setFormat = (agg, format) => {
	agg.format = format;
	if (format.includes("int")) agg.isInt = true;
};
const minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
const maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
const formatContributor = (ranges) => (agg, def) => {
	setFormat(agg, def.format);
	const [minimum, maximum] = ranges[def.format];
	narrowMin(agg, "minimum", minimum);
	narrowMax(agg, "maximum", maximum);
};
const contributors = {
	greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
	less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
	multiple_of: (agg, def) => addDivisor(agg, def.value),
	number_format: formatContributor(NUMBER_FORMAT_RANGES),
	bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
	min_length: minContributor,
	max_length: maxContributor,
	length_equals: (agg, def) => narrowBoth(agg, def.length),
	min_size: minContributor,
	max_size: maxContributor,
	size_equals: (agg, def) => narrowBoth(agg, def.size),
	string_format: (agg, def) => {
		setFormat(agg, def.format);
		if (def.pattern) addPattern(agg, def.pattern);
		if (def.format === "base64" || def.format === "base64url") agg.contentEncoding = def.format;
		if (def.local || def.precision === -1) agg.laxFormat = true;
	},
	mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
	const agg = {};
	const def = schema._zod.def;
	const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
	for (const ch of list) contributors[ch._zod.def.check]?.(agg, ch._zod.def);
	const bag = schema._zod.bag;
	if (bag.minimum !== void 0) narrowMin(agg, "minimum", bag.minimum);
	if (bag.exclusiveMinimum !== void 0) narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
	if (bag.maximum !== void 0) narrowMax(agg, "maximum", bag.maximum);
	if (bag.exclusiveMaximum !== void 0) narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
	if (bag.multipleOf !== void 0) addDivisor(agg, bag.multipleOf);
	if (bag.format !== void 0) {
		agg.format ?? (agg.format = bag.format);
		if (bag.format.includes("int")) agg.isInt = true;
	}
	if (bag.mime) intersectMime(agg, bag.mime);
	for (const pattern of bag.patterns ?? []) addPattern(agg, pattern);
	return agg;
}
const numberProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
	json.type = isInt ? "integer" : "number";
	const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
	const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
	const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
	if (exMin) {
		if (legacy) {
			json.minimum = exclusiveMinimum;
			json.exclusiveMinimum = true;
		} else json.exclusiveMinimum = exclusiveMinimum;
	} else if (typeof minimum === "number") json.minimum = minimum;
	if (exMax) {
		if (legacy) {
			json.maximum = exclusiveMaximum;
			json.exclusiveMaximum = true;
		} else json.exclusiveMaximum = exclusiveMaximum;
	} else if (typeof maximum === "number") json.maximum = maximum;
	if (multipleOf) {
		const divisors = /* @__PURE__ */ new Set();
		for (const divisor of multipleOf) if (Number.isFinite(divisor) && divisor !== 0) divisors.add(Math.abs(divisor));
		else handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
		const [first, ...rest] = divisors;
		if (first !== void 0) json.multipleOf = first;
		if (rest.length) json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
	}
};
const neverProcessor = (_schema, _ctx, json, _params) => {
	json.not = {};
};
const enumProcessor = (schema, _ctx, json, _params) => {
	const values = getEnumValues(schema._zod.def.entries);
	if (values.length === 0) {
		json.not = {};
		return;
	}
	if (values.every((v) => typeof v === "number")) json.type = "number";
	if (values.every((v) => typeof v === "string")) json.type = "string";
	json.enum = values;
};
const customProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
const transformProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
const arrayProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
	json.type = "array";
	json.items = processSchema(def.element, ctx, {
		...params,
		path: [...params.path, "items"]
	});
};
function inputOptin(schema) {
	const def = schema._zod.def;
	if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) return inputOptin(def.out);
	if (def.type === "catch") return inputOptin(def.innerType);
	return schema._zod.optin;
}
const objectProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const shape = def.shape;
	if (Object.getOwnPropertySymbols(shape).length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) return;
	json.type = "object";
	json.properties = {};
	for (const key in shape) assignProp(json.properties, key, processSchema(shape[key], ctx, {
		...params,
		path: [
			...params.path,
			"properties",
			key
		]
	}));
	const requiredKeys = [];
	for (const key of Object.keys(shape)) {
		const field = def.shape[key];
		if (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) requiredKeys.push(key);
	}
	if (requiredKeys.length > 0) json.required = requiredKeys;
	if (def.catchall?._zod.def.type === "never") json.additionalProperties = false;
	else if (!def.catchall) {
		if (ctx.io === "output") json.additionalProperties = false;
	} else if (def.catchall) json.additionalProperties = processSchema(def.catchall, ctx, {
		...params,
		path: [...params.path, "additionalProperties"]
	});
};
const unionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const isExclusive = def.inclusive === false;
	const options = def.options.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			isExclusive ? "oneOf" : "anyOf",
			i
		]
	}));
	if (isExclusive) json.oneOf = options;
	else json.anyOf = options;
};
const intersectionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const a = processSchema(def.left, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			0
		]
	});
	const b = processSchema(def.right, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			1
		]
	});
	const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
	const allOf = [...isSimpleIntersection(a) ? a.allOf : [a], ...isSimpleIntersection(b) ? b.allOf : [b]];
	json.allOf = allOf;
	ctx.intersections.push(allOf);
};
const tupleProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "array";
	const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
	const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
	const prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			prefixPath,
			i
		]
	}));
	const rest = def.rest ? processSchema(def.rest, ctx, {
		...params,
		path: [
			...params.path,
			restPath,
			...ctx.target === "openapi-3.0" ? [def.items.length] : []
		]
	}) : null;
	let minItems = def.items.length;
	while (minItems > 0) {
		const item = def.items[minItems - 1];
		if (!(ctx.io === "input" ? inputOptin(item) !== void 0 : item._zod.optout === "optional")) break;
		minItems--;
	}
	const maxItems = def.items.length;
	const isClosed = !def.rest;
	if (ctx.target === "draft-2020-12") {
		json.prefixItems = prefixItems;
		if (isClosed) json.items = false;
		else if (rest) json.items = rest;
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	} else if (ctx.target === "openapi-3.0") {
		json.items = { anyOf: prefixItems };
		if (rest) json.items.anyOf.push(rest);
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	} else {
		json.items = prefixItems;
		if (isClosed) json.additionalItems = false;
		else if (rest) json.additionalItems = rest;
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	}
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
};
const nullableProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const inner = processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	if (ctx.target === "openapi-3.0") {
		seen.ref = def.innerType;
		json.nullable = true;
	} else json.anyOf = [inner, { type: "null" }];
};
const nonoptionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
/** Round-trips a default value through JSON so the emitted schema is guaranteed to be valid JSON.
* A BigInt has no reliable encoding, so it goes through `unrepresentable` like any other
* unrepresentable value. Returns a sentinel when the caller must not write a default of its own. */
const UNREPRESENTABLE_DEFAULT = Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
	let unrepresentable = false;
	const serialized = JSON.stringify(value, (_, val) => {
		if (typeof val !== "bigint") return val;
		unrepresentable = true;
		return null;
	});
	if (!unrepresentable) return JSON.parse(serialized);
	handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
	return UNREPRESENTABLE_DEFAULT;
}
const defaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json.default = value;
};
const prefaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	if (ctx.io !== "input") return;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json._prefault = value;
};
const catchProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	let catchValue;
	try {
		catchValue = def.catchValue(void 0);
	} catch {
		handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	json.default = catchValue;
};
const pipeProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	const inIsTransform = def.in._zod.traits.has("$ZodTransform");
	const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
	processSchema(innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = innerType;
};
const readonlyProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	json.readOnly = true;
};
const optionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
// node_modules/zod/v4/classic/errors.js
const _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
	Object.defineProperty(proto, key, {
		configurable: true,
		enumerable: false,
		get() {
			const value = make(this);
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
			return value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
		}
	});
}
const initializer = (inst, issues) => {
	$ZodError.init(inst, issues);
	inst.name = "ZodError";
	const proto = Object.getPrototypeOf(inst);
	if (_installedErrorProtos.has(proto)) return;
	_installedErrorProtos.add(proto);
	_lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
	_lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
	_lazyMethod(proto, "addIssue", (self) => (issue) => {
		self.issues.push(issue);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	_lazyMethod(proto, "addIssues", (self) => (issues) => {
		self.issues.push(...issues);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	Object.defineProperty(proto, "isEmpty", {
		configurable: true,
		enumerable: false,
		get() {
			return this.issues.length === 0;
		}
	});
};
const ZodRealError = /*@__PURE__*/ $constructor("ZodError", initializer, void 0, { Parent: Error });
// node_modules/zod/v4/classic/parse.js
const parse = /* @__PURE__ */ _parse(ZodRealError);
const parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
const safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
const safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
const encode = /* @__PURE__ */ _encode(ZodRealError);
const decode = /* @__PURE__ */ _decode(ZodRealError);
const encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
const decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
const safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
const safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
const safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
const safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);
// node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
	if (!globalConfig.localeError) config(en_default());
}
function _ensureDefaultMemoizer() {
	if (!globalConfig.memoizer) config({ memoizer: memoizer() });
}
const ZodType = /*@__PURE__*/ $constructor("ZodType", (inst, def) => {
	_ensureDefaultLocale();
	$ZodType.init(inst, def);
	inst.def = def;
	inst.type = def.type;
	return inst;
}, {
	check(...chks) {
		const def = this.def;
		return this.clone(mergeDefs(def, { checks: [...def.checks ?? [], ...chks.map((ch) => typeof ch === "function" ? { _zod: {
			check: ch,
			def: { check: "custom" },
			onattach: []
		} } : ch)] }), { parent: true });
	},
	with(...chks) {
		return this.check(...chks);
	},
	clone(def, params) {
		return clone(this, def, params);
	},
	brand() {
		return this;
	},
	register(reg, meta) {
		reg.add(this, meta);
		return this;
	},
	refine(check, params) {
		return this.check(refine(check, params));
	},
	superRefine(refinement, params) {
		return this.check(superRefine(refinement, params));
	},
	overwrite(fn) {
		return this.check(/* @__PURE__ */ _overwrite(fn));
	},
	optional() {
		return optional(this);
	},
	exactOptional() {
		return exactOptional(this);
	},
	nullable() {
		return nullable(this);
	},
	nullish() {
		return optional(nullable(this));
	},
	nonoptional(params) {
		return nonoptional(this, params);
	},
	array() {
		return array(this);
	},
	or(arg) {
		return union([this, arg]);
	},
	and(arg) {
		return intersection(this, arg);
	},
	transform(tx) {
		return pipe(this, transform(tx));
	},
	default(d) {
		return _default(this, d);
	},
	prefault(d) {
		return prefault(this, d);
	},
	catch(params) {
		return _catch(this, params);
	},
	pipe(target) {
		return pipe(this, target);
	},
	readonly() {
		return readonly(this);
	},
	describe(description) {
		const cl = this.clone();
		globalRegistry.add(cl, { description });
		return cl;
	},
	meta(...args) {
		if (args.length === 0) return globalRegistry.get(this);
		const cl = this.clone();
		globalRegistry.add(cl, args[0]);
		return cl;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(fn, ...args) {
		return args.length === 0 ? fn(this) : fn(this, ...args);
	},
	get "~standard"() {
		return hide(this, "~standard", {
			...standardProps(this),
			jsonSchema: {
				input: createStandardJSONSchemaMethod(this, "input"),
				output: createStandardJSONSchemaMethod(this, "output")
			}
		});
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	},
	parse: function _parse(data, params) {
		return parse(this, data, params, { callee: _parse });
	},
	parseAsync: async function _parseAsync(data, params) {
		return await parseAsync(this, data, params, { callee: _parseAsync });
	},
	safeParse(data, params) {
		return safeParse(this, data, params);
	},
	async safeParseAsync(data, params) {
		return safeParseAsync(this, data, params);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(value) {
		own(this, "spa", value);
	},
	validate(data, params) {
		return validate(this, data, params);
	},
	validateAsync(data, params) {
		return validateAsync$1(this, data, params);
	},
	encode: function _encode(data, params) {
		return encode(this, data, params, { callee: _encode });
	},
	decode: function _decode(data, params) {
		return decode(this, data, params, { callee: _decode });
	},
	encodeAsync: async function _encodeAsync(data, params) {
		return await encodeAsync(this, data, params, { callee: _encodeAsync });
	},
	decodeAsync: async function _decodeAsync(data, params) {
		return await decodeAsync(this, data, params, { callee: _decodeAsync });
	},
	safeEncode(data, params) {
		return safeEncode(this, data, params);
	},
	safeDecode(data, params) {
		return safeDecode(this, data, params);
	},
	async safeEncodeAsync(data, params) {
		return safeEncodeAsync(this, data, params);
	},
	async safeDecodeAsync(data, params) {
		return safeDecodeAsync(this, data, params);
	},
	toJSONSchema(params) {
		return createToJSONSchemaMethod(this, {})(params);
	},
	get description() {
		return globalRegistry.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
});
const ZodNumber = /*@__PURE__*/ $constructor("ZodNumber", (inst, def) => {
	$ZodNumber.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
	inst.isFinite = true;
}, /*@__PURE__*/ derived({
	minValue: (inst) => {
		const { minimum, exclusiveMinimum } = aggregateChecks(inst);
		return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
	},
	maxValue: (inst) => {
		const { maximum, exclusiveMaximum } = aggregateChecks(inst);
		return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
	},
	isInt: (inst) => {
		const { isInt, multipleOf } = aggregateChecks(inst);
		return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
	},
	format: (inst) => aggregateChecks(inst).format ?? null
}, {
	gt(value, params) {
		return this.check(/* @__PURE__ */ _gt(value, params));
	},
	gte(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	min(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	lt(value, params) {
		return this.check(/* @__PURE__ */ _lt(value, params));
	},
	lte(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	max(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	int(params) {
		return this.check(int(params));
	},
	safe(params) {
		return this.check(int(params));
	},
	positive(params) {
		return this.check(/* @__PURE__ */ _gt(0, params));
	},
	nonnegative(params) {
		return this.check(/* @__PURE__ */ _gte(0, params));
	},
	negative(params) {
		return this.check(/* @__PURE__ */ _lt(0, params));
	},
	nonpositive(params) {
		return this.check(/* @__PURE__ */ _lte(0, params));
	},
	multipleOf(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	step(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	finite() {
		return this;
	}
}));
function number(params) {
	return /* @__PURE__ */ _number(ZodNumber, params);
}
const ZodNumberFormat = /*@__PURE__*/ $constructor("ZodNumberFormat", (inst, def) => {
	$ZodNumberFormat.init(inst, def);
	ZodNumber.init(inst, def);
});
function int(params) {
	return /* @__PURE__ */ _int(ZodNumberFormat, params);
}
const ZodUnknown = /*@__PURE__*/ $constructor("ZodUnknown", (inst, def) => {
	$ZodUnknown.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => void 0;
});
function unknown() {
	return /* @__PURE__ */ _unknown(ZodUnknown);
}
const ZodNever = /*@__PURE__*/ $constructor("ZodNever", (inst, def) => {
	$ZodNever.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
	return /* @__PURE__ */ _never(ZodNever, params);
}
const ZodArray = /*@__PURE__*/ $constructor("ZodArray", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodArray.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
	inst.element = def.element;
}, {
	min(n, params) {
		return this.check(/* @__PURE__ */ _minLength(n, params));
	},
	nonempty(params) {
		return this.check(/* @__PURE__ */ _minLength(1, params));
	},
	max(n, params) {
		return this.check(/* @__PURE__ */ _maxLength(n, params));
	},
	length(n, params) {
		return this.check(/* @__PURE__ */ _length(n, params));
	},
	unwrap() {
		return this.element;
	}
});
function array(element, params) {
	return /* @__PURE__ */ _array(ZodArray, element, params);
}
const ZodObject = /*@__PURE__*/ $constructor("ZodObject", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodObjectJIT.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
	installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
	keyof() {
		return _enum(Object.keys(this._zod.def.shape));
	},
	catchall(catchall) {
		return this.clone(mergeDefs(this._zod.def, { catchall }));
	},
	passthrough() {
		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
	},
	loose() {
		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
	},
	strict() {
		return this.clone(mergeDefs(this._zod.def, { catchall: never() }));
	},
	strip() {
		return this.clone(mergeDefs(this._zod.def, { catchall: void 0 }));
	},
	extend(incoming) {
		return extend(this, incoming);
	},
	safeExtend(incoming) {
		return safeExtend(this, incoming);
	},
	merge(other) {
		return merge(this, other);
	},
	pick(mask) {
		return pick(this, mask);
	},
	omit(mask) {
		return omit(this, mask);
	},
	partial(...args) {
		return partial(ZodOptional, this, args[0]);
	},
	exactPartial(...args) {
		return partial(ZodExactOptional, this, args[0], "exactPartial");
	},
	required(...args) {
		return required(ZodNonOptional, this, args[0]);
	}
});
function object(shape, params) {
	const def = {
		type: "object",
		shape: shape ?? {},
		...normalizeParams(params)
	};
	return new ZodObject(def);
}
const ZodUnion = /*@__PURE__*/ $constructor("ZodUnion", (inst, def) => {
	$ZodUnion.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
	inst.options = def.options;
});
function union(options, params) {
	return new ZodUnion({
		type: "union",
		options,
		...normalizeParams(params)
	});
}
const ZodIntersection = /*@__PURE__*/ $constructor("ZodIntersection", (inst, def) => {
	$ZodIntersection.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
	return new ZodIntersection({
		type: "intersection",
		left,
		right
	});
}
const ZodTuple = /*@__PURE__*/ $constructor("ZodTuple", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodTuple.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => tupleProcessor(inst, ctx, json, params);
}, {
	rest(rest) {
		return this.clone({
			...this._zod.def,
			rest
		});
	},
	partial() {
		const def = this._zod.def;
		if (def.checks?.length) throw new Error(".partial() cannot be used on tuple schemas containing refinements");
		return this.clone({
			...def,
			items: def.items.map((item) => new ZodOptional({
				type: "optional",
				innerType: item
			}))
		});
	}
});
function tuple(items, _paramsOrRest, _params) {
	const hasRest = _paramsOrRest instanceof $ZodType;
	return new ZodTuple({
		type: "tuple",
		items,
		rest: hasRest ? _paramsOrRest : null,
		...normalizeParams(hasRest ? _params : _paramsOrRest)
	});
}
const ZodEnum = /*@__PURE__*/ $constructor("ZodEnum", (inst, def) => {
	$ZodEnum.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
	inst.enum = def.entries;
	inst.options = [...inst._zod.values];
	const keys = new Set(Object.keys(def.entries));
	inst.extract = (values, params) => {
		const newEntries = {};
		for (const value of values) if (keys.has(value)) newEntries[value] = def.entries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
	inst.exclude = (values, params) => {
		const newEntries = { ...def.entries };
		for (const value of values) if (keys.has(value)) delete newEntries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
});
function _enum(values, params) {
	const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
	return new ZodEnum({
		type: "enum",
		entries,
		...normalizeParams(params)
	});
}
const ZodTransform = /*@__PURE__*/ $constructor("ZodTransform", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodTransform.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
	inst._zod.parse = (payload, _ctx) => {
		if (_ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		payload.addIssue = (issue$1) => {
			if (typeof issue$1 === "string") payload.issues.push(issue(issue$1, payload.value, def));
			else {
				const _issue = issue$1;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = inst);
				payload.issues.push(issue(_issue));
			}
		};
		const output = def.transform(payload.value, payload);
		if (output instanceof Promise) return output.then((output) => {
			payload.value = output;
			return payload;
		});
		payload.value = output;
		return payload;
	};
});
function transform(fn) {
	return new ZodTransform({
		type: "transform",
		transform: fn
	});
}
const ZodOptional = /*@__PURE__*/ $constructor("ZodOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
	return new ZodOptional({
		type: "optional",
		innerType
	});
}
const ZodExactOptional = /*@__PURE__*/ $constructor("ZodExactOptional", (inst, def) => {
	$ZodExactOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
	return new ZodExactOptional({
		type: "optional",
		innerType
	});
}
const ZodNullable = /*@__PURE__*/ $constructor("ZodNullable", (inst, def) => {
	$ZodNullable.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
	return new ZodNullable({
		type: "nullable",
		innerType
	});
}
const ZodDefault = /*@__PURE__*/ $constructor("ZodDefault", (inst, def) => {
	$ZodDefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
	return new ZodDefault({
		type: "default",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
const ZodPrefault = /*@__PURE__*/ $constructor("ZodPrefault", (inst, def) => {
	$ZodPrefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
	return new ZodPrefault({
		type: "prefault",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
const ZodNonOptional = /*@__PURE__*/ $constructor("ZodNonOptional", (inst, def) => {
	$ZodNonOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
	return new ZodNonOptional({
		type: "nonoptional",
		innerType,
		...normalizeParams(params)
	});
}
const ZodCatch = /*@__PURE__*/ $constructor("ZodCatch", (inst, def) => {
	$ZodCatch.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
	return new ZodCatch({
		type: "catch",
		innerType,
		catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
	});
}
const ZodPipe = /*@__PURE__*/ $constructor("ZodPipe", (inst, def) => {
	$ZodPipe.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
	inst.in = def.in;
	inst.out = def.out;
});
function pipe(in_, out) {
	return new ZodPipe({
		type: "pipe",
		in: in_,
		out
	});
}
const ZodReadonly = /*@__PURE__*/ $constructor("ZodReadonly", (inst, def) => {
	$ZodReadonly.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
	return new ZodReadonly({
		type: "readonly",
		innerType
	});
}
const ZodCustom = /*@__PURE__*/ $constructor("ZodCustom", (inst, def) => {
	$ZodCustom.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
	return /* @__PURE__ */ _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
	return /* @__PURE__ */ _superRefine(fn, params);
}
// src/routing.ts
const pair = tuple([number().min(-180).max(180), number().min(-90).max(90)]).transform(([lng, lat]) => ({
	lng,
	lat
}));
object({ paths: array(object({
	distance: number().nonnegative(),
	time: number().nonnegative(),
	points: object({ coordinates: array(pair).min(2) }),
	snapped_waypoints: object({ coordinates: tuple([pair, pair]) })
})).min(1) });
function distance(a, b) {
	const r = Math.PI / 180;
	return 12742e3 * Math.asin(Math.min(1, Math.sqrt(Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lng - a.lng) * r / 2) ** 2)));
}
function inRegion(p) {
	return p.lat >= 12.65 && p.lat <= 13.91 && p.lng >= 100.38 && p.lng <= 101.23;
}
function visitName(place, title) {
	if (!title || !/^엠스피어\s*·/i.test(place) || /NARA/i.test(title)) return place;
	const venue = title.split(" · ")[0];
	return venue.includes("엠스피어") ? venue : venue + " (엠스피어)";
}
function daySegments(s, day, locations) {
	const places = new Map(s.places.map((p) => [p.id, p]));
	const pin = (id) => {
		const p = places.get(String(id));
		if (!p) return { name: "장소 미지정" };
		if (p.lat != null && p.lng != null) return {
			id: p.id,
			name: p.name,
			point: {
				lat: p.lat,
				lng: p.lng
			},
			source: "일정에 저장된 핀"
		};
		const loc = locations[String(p.legacy_key)];
		return loc ? {
			id: p.id,
			name: p.name,
			point: {
				lat: loc[0],
				lng: loc[1]
			},
			source: loc[2]
		} : {
			id: p.id,
			name: p.name
		};
	};
	const routes = s.routes.filter((r) => r.day_id === day).sort((a, b) => a.seq - b.seq);
	if (routes.length && !routes.some((r) => r.stale)) return routes.flatMap((r) => {
		const detail = r.detail ?? {};
		const k = detail.k ?? "", time = detail.time ?? "";
		const a = pin(r.from_place), b = pin(r.to_place), mode = String(r.mode);
		let reason;
		if (/항공|엘리베이터|보트|페리|MRT/.test(mode)) reason = "도로 계산 제외";
		else if ([
			"A-EB",
			"EB-A",
			"A-C",
			"L-LR",
			"U-TK"
		].includes(k)) reason = "시설 내부 이동";
		else if (!a.point || !b.point) reason = "위치 또는 픽업 지점 확인 필요";
		if (k === "SH-Y") {
			const exit = pin(s.places.find((p) => p.legacy_key === "WS")?.id);
			return [{
				a,
				b: exit,
				mode: "도보 · 출구까지",
				profile: "walk",
				time: ""
			}, {
				a: exit,
				b,
				mode: "택시 · 두 구간 합산 예산",
				profile: "drive",
				time
			}];
		}
		const profile = reason ? void 0 : ["도보", "walk"].includes(mode) ? "walk" : /택시|전용차|Grab|픽업|투어 밴|^drive$/.test(mode) ? "drive" : void 0;
		return [{
			a,
			b,
			mode,
			time,
			profile,
			reason: profile ? void 0 : reason || "이동 방식 확인 필요"
		}];
	});
	const stops = s.items.filter((i) => i.day_id === day && i.status !== "task").flatMap((i) => {
		const ids = i.metadata?.stops;
		if (!i.place_id) return [{
			name: i.title,
			visitId: i.id
		}];
		return (Array.isArray(ids) && ids[0] === i.place_id ? ids : [i.place_id]).map((id) => {
			const p = pin(id);
			if (id === i.place_id) p.name = visitName(p.name, i.title);
			return {
				...p,
				visitId: i.id
			};
		});
	});
	return stops.slice(1).map((b, i) => ({
		a: stops[i],
		b,
		mode: "이동 방식 선택",
		time: "",
		reason: !stops[i].point || !b.point ? "위치 또는 픽업 지점 확인 필요" : void 0
	}));
}
// src/eta.ts
function minutes(s) {
	if (!s || !/^([01]\d|2[0-3]):[0-5]\d/.test(s)) return null;
	return Number(s.slice(0, 2)) * 60 + Number(s.slice(3, 5));
}
function eta(depart, seconds, next) {
	const start = minutes(depart), target = minutes(next);
	if (start === null || !seconds || seconds < 0 || !Number.isFinite(seconds)) return null;
	const end = start + Math.ceil(seconds / 60);
	const clock = (/* @__PURE__ */ new Date(end * 6e4)).toISOString().slice(11, 16);
	const due = target === null ? null : target < start && start - target > 720 ? target + 1440 : target;
	return {
		clock: (end >= 1440 ? "다음 날 " : "") + clock,
		slack: due === null ? null : due - end
	};
}
// src/departure.ts
function suggest(due, duration) {
	const end = minutes(due);
	if (end == null || !duration || duration <= 0 || !Number.isFinite(duration)) return null;
	const start = end - Math.ceil(duration);
	return (start < 0 ? "전날 " : "") + (/* @__PURE__ */ new Date(start * 6e4)).toISOString().slice(11, 16);
}
function departure(s, n, legs) {
	const day = s.days[n], prev = s.days[n - 1];
	const rows = s.items.filter((i) => i.day_id === day.id && i.status !== "task");
	const first = rows[0];
	const choice = s.trip.board?.["origin:" + day.id]?.origin;
	const lodging = prev?.lodging?.trim();
	if (!first || first.kind === "plane" || /항공|공항 출발|기내|출국|KE\d{3}/i.test(first.title) || !choice && (!lodging || /기내|항공|야간버스/.test(lodging) || Date.parse(day.local_date) - Date.parse(prev.local_date) !== 864e5)) return;
	const matches = s.places.filter((p) => choice ? p.id === choice : p.name.trim() === lodging);
	const place = matches.length === 1 ? matches[0] : void 0;
	const pin = (p) => ({
		id: p.id,
		name: p.name,
		point: p.lat == null || p.lng == null ? void 0 : {
			lat: p.lat,
			lng: p.lng
		}
	});
	const home = place ? pin(place) : { name: lodging || "출발지 미정" };
	const source = choice ? "직접 지정" : "전날 숙소";
	const base = {
		home,
		source
	};
	if (!home.point || !home.id) return {
		...base,
		reason: "출발 위치 미확인"
	};
	if (!inRegion(home.point)) return {
		...base,
		reason: "지도 범위 밖"
	};
	let start = legs[0];
	const already = start?.a.id === home.id;
	const atHotel = first.place_id === home.id;
	const breakfast = !first.place_id && first.kind === "breakfast" && !first.start_local && !choice;
	const visit = atHotel || breakfast ? rows.find((i, index) => index > 0 && i.place_id !== home.id && !(i.kind === "breakfast" && !i.place_id && !i.start_local)) : first;
	if (!visit) return {
		...base,
		reason: "숙소 내 일정"
	};
	if (/픽업|pick.?up|셔틀|투어 밴/i.test(visit.title + " " + (start?.mode || "")) || visit.kind === "boat" || visit.kind === "plane") return {
		...base,
		reason: "픽업·탑승 지점 확인"
	};
	const destination = s.places.find((p) => p.id === visit.place_id);
	if (!destination) return {
		...base,
		reason: "첫 방문 위치 미확인"
	};
	const target = pin(destination);
	if (already && start.b.id === target.id && !target.point && visit.status === "idea" && /백만년 바위공원/.test(target.name) && /백만년 바위공원/.test(visit.title)) {
		target.point = {
			lat: 12.958398,
			lng: 100.940624
		};
		target.source = "참고 위치";
		start = legs[0] = {
			...start,
			b: target,
			mode: "차량 가정 · 참고 위치",
			profile: "drive",
			reason: void 0
		};
	}
	if (!target.point) return {
		...base,
		reason: "첫 방문 좌표 미확인"
	};
	if (!inRegion(target.point)) return {
		...base,
		reason: "지도 범위 밖"
	};
	if (distance(home.point, target.point) < 1) return {
		...base,
		reason: "같은 장소"
	};
	const meta = {
		due: visit.timezone && visit.timezone !== day.timezone ? null : visit.start_local,
		visit: visit.id,
		source
	};
	if (already) {
		if (start.b.id !== target.id || !start.profile) return {
			...base,
			reason: start.reason || "기존 이동 구간 확인"
		};
		legs[0] = {
			...start,
			departure: meta
		};
	} else {
		if (breakfast) return {
			...base,
			reason: "조식 위치 확인 필요"
		};
		if (atHotel) return {
			...base,
			reason: "숙소 출발 구간 확인"
		};
		const leg = {
			a: home,
			b: target,
			profile: "drive",
			mode: "차량 가정",
			time: "",
			departure: {
				...meta,
				added: true
			}
		};
		const back = legs[0];
		if (back && !back.profile && back.a.id === target.id && back.b.id === home.id && back.mode === "이동 방식 선택" && rows[1]?.place_id === home.id && !/픽업|보트|페리/.test(rows[1].title)) legs[0] = {
			...back,
			profile: "drive",
			reason: void 0,
			mode: "차량 가정"
		};
		legs.unshift(leg);
	}
	return {
		...base,
		reason: void 0
	};
}
// src/shared-map.ts
function sharedPlan(s) {
	const pins = new Map(s.places.map((p) => [p.id, p]));
	const days = s.days.map((day, n) => {
		const rows = s.items.filter((i) => i.day_id === day.id && i.status !== "task");
		const legs = daySegments(s, day.id, {}).map((l) => {
			if (l.profile || l.mode !== "이동 방식 선택" || !l.a.point || !l.b.point) return l;
			if (!inRegion(l.a.point) || !inRegion(l.b.point)) return {
				...l,
				reason: "지도 범위 밖"
			};
			if (l.a.id === l.b.id) return {
				...l,
				reason: "같은 장소"
			};
			const island = (p) => p.lat > 12.88 && p.lat < 12.96 && p.lng > 100.74 && p.lng < 100.82;
			if (island(l.a.point) !== island(l.b.point)) return {
				...l,
				reason: "해상 구간 · 페리 이동"
			};
			const endpoints = rows.filter((r) => r.id === l.a.visitId || r.id === l.b.visitId);
			if (endpoints.length === 2 && endpoints.every((r) => r.kind === "plane")) return {
				...l,
				reason: "항공 이동"
			};
			if (s.routes.some((r) => r.day_id === day.id && /보트|페리/.test(String(r.mode)) && r.from_place === l.a.id && r.to_place === l.b.id)) return {
				...l,
				reason: "선박 구간 확인 필요"
			};
			return {
				...l,
				profile: "drive",
				reason: void 0,
				mode: "차량 가정"
			};
		});
		const single = [];
		if (!legs.length && rows.length === 1) {
			const p = pins.get(rows[0].place_id ?? "");
			if (p && p.lat != null && p.lng != null && inRegion({
				lat: p.lat,
				lng: p.lng
			})) single.push({
				name: p.name,
				point: {
					lat: p.lat,
					lng: p.lng
				}
			});
		}
		const origin = departure(s, n, legs);
		return {
			date: day.local_date,
			legs,
			single,
			origin
		};
	});
	return {
		revision: s.trip.revision,
		days
	};
}
// src/fares.ts
function area({ lat, lng }) {
	if (lat >= 13.66 && lat <= 13.8 && lng >= 100.44 && lng <= 100.64) return "bkk";
	if (lat >= 12.71 && lat <= 13.01 && lng >= 100.83 && lng <= 100.99) return "pty";
	if (lat >= 13.66 && lat <= 13.72 && lng >= 100.73 && lng <= 100.78) return "airport";
}
function blend(a, b, t) {
	return [Math.floor((a[0] + t * (b[0] - a[0])) / 5) * 5, Math.ceil((a[1] + t * (b[1] - a[1])) / 5) * 5];
}
function fare(a, b, mode, meters) {
	if (!a || !b || !Number.isFinite(meters) || meters <= 0) return;
	const x = area(a), y = area(b), km = meters / 1e3, bike = mode === "motorcycle";
	if (!x || !y) return;
	function trip(unit, source, model) {
		const count = bike ? 2 : 1;
		return {
			unit,
			count,
			total: [unit[0] * count, unit[1] * count],
			source,
			model
		};
	}
	if (x !== y) {
		if (!bike && [x, y].includes("airport") && [x, y].includes("bkk") && km >= 15 && km <= 50) return trip([380, 450], "bangkok", "수완나품–수쿰윗 Grab 사례 · 통행료 별도");
		if (bike || km < 90 || km > 190 || ![x, y].includes("pty")) return;
		return [x, y].includes("airport") ? trip([1200, 2e3], "pattaya", "수완나품 ↔ 파타야 · Grab·Bolt") : trip([1400, 1600], "local", "방콕 ↔ 파타야 · Grab·Bolt");
	}
	if (x === "airport" || km > 10) return;
	if (x === "bkk") {
		if (km <= 2) return trip(bike ? [25, 25] : [45, 45], "grab", "방콕 Grab 기본요금부터");
		const near = bike ? [35, 65] : [80, 130], far = bike ? [80, 140] : [150, 260];
		return trip(km <= 4 ? near : km >= 7 ? far : blend(near, far, (km - 4) / 3), "bangkok", "방콕 Grab" + (km > 4 && km < 7 ? " · 구간 사이 추정" : ""));
	}
	if (bike) {
		if (km < 2) return trip([30, 50], "local", "파타야 오토바이 택시");
		if (km <= 4) return trip([30, 60], "short", "파타야 Bolt");
		return trip(km < 5 ? blend([30, 60], [80, 150], km - 4) : [80, 150], "local", "파타야 오토바이 택시" + (km < 5 ? " · 구간 사이 추정" : ""));
	}
	return trip(km <= 2.5 ? [50, 90] : km <= 5 ? blend([50, 90], [80, 150], (km - 2.5) / 2.5) : km <= 7 ? blend([80, 150], [100, 180], (km - 5) / 2) : [100 + 5 * Math.floor((km - 7) * 6 / 5), 180 + 5 * Math.ceil((km - 7) * 12 / 5)], "pattaya", "파타야 Grab·Bolt" + (km > 7 ? " · 7km 이후 거리 단가 추정" : " · 거리별 추정"));
}
function money([lo, hi], won = false) {
	const fmt = (v) => won ? Math.round(v * 39.46 / 100) * 100 : v;
	return (won ? "₩" : "฿") + fmt(lo).toLocaleString("ko-KR") + (lo === hi ? "~" : "–" + fmt(hi).toLocaleString("ko-KR"));
}
// src/transport.ts
function savedLegs(s, day, legs) {
	const seen = /* @__PURE__ */ new Map();
	return legs.map((l) => {
		const pair = l.a.id + ":" + l.b.id;
		const i = l.departure?.added ? 999999 : seen.get(pair) ?? 0;
		if (!l.departure?.added) seen.set(pair, i + 1);
		const code = [
			"route",
			s.days[day].id,
			l.a.id,
			l.b.id,
			i
		].join(":");
		const decision = s.trip.board?.[code];
		const selected = decision?.motorcycle ? "motorcycle" : decision?.mode === "auto" ? void 0 : decision?.mode;
		return {
			...l,
			code,
			decision,
			selected
		};
	});
}
function portion(l, result) {
	const mode = l.selected;
	if (!mode) return {
		kind: l.profile ? "pending" : "outside",
		minutes: null,
		cost: null
	};
	return {
		kind: "saved",
		minutes: (mode === "motorcycle" ? l.decision?.minutes : void 0) ?? (result?.seconds ? Math.ceil(result.seconds / 60) : null),
		cost: mode === "walk" ? [0, 0] : fare(l.a.point, l.b.point, mode, result?.meters ?? 0)?.total ?? null
	};
}
function sumTransport(rows) {
	let minutes = 0, unknownTime = 0, low = 0, high = 0, minimum = false, unknownCost = 0, selected = 0, pending = 0, outside = 0;
	for (const row of rows) {
		if (row.kind === "pending") {
			pending++;
			continue;
		}
		if (row.kind === "outside") {
			outside++;
			continue;
		}
		selected++;
		if (row.minutes == null) unknownTime++;
		else minutes += row.minutes;
		if (!row.cost) {
			unknownCost++;
			continue;
		}
		low += row.cost[0];
		high += row.cost[1];
		if (row.cost[0] > 0 && row.cost[0] === row.cost[1]) minimum = true;
	}
	return {
		minutes,
		unknownTime,
		low,
		high,
		minimum,
		unknownCost,
		selected,
		pending,
		outside
	};
}
// scripts/agent-client.mjs
const endpoint = "https://iovqssodkxzjhtapazve.supabase.co";
const pub = "sb_publishable_3t5B2I9BFTCrqzv-pdGbRA_c5BKXfYp";
const views = [
	"discussions",
	"shopping",
	"guide",
	"changes",
	"tasks",
	"candidates",
	"transport",
	"research",
	"context",
	"itinerary"
];
async function rpc(view, body = {}) {
	if (!views.includes(view) || !/^plan_[a-f0-9]{64}$/.test(process.env.PLANNER_TOKEN || "")) throw Error("check key");
	const r = await fetch(endpoint + "/rest/v1/rpc/agent_" + view, {
		method: "POST",
		redirect: "error",
		cache: "no-store",
		signal: AbortSignal.timeout(2e4),
		headers: {
			apikey: pub,
			"x-planner-token": process.env.PLANNER_TOKEN,
			"Content-Type": "application/json"
		},
		body: JSON.stringify(body)
	});
	if (!r.ok) throw Error("HTTP " + r.status);
	return r.json();
}
async function download(name) {
	const r = await fetch("https://margarets00.github.io/itinerary-atlas/maps/" + name + ".bin", {
		redirect: "error",
		signal: AbortSignal.timeout(3e4)
	});
	if (!r.ok) throw Error("road data");
	return new Uint8Array(await r.arrayBuffer());
}
const unpack = (b) => Uint8Array.from(gunzipSync(b, { maxOutputLength: 0x8000000 })).buffer;
function prices(range) {
	return range ? {
		thb: range,
		krw: range.map((x) => Math.round(x * 39.46 / 100) * 100),
		display: range[1] === 0 ? "฿0 · ₩0" : money(range) + " · " + money(range, true)
	} : null;
}
function totals(rows) {
	const s = sumTransport(rows);
	return {
		...s,
		known_cost: s.selected > s.unknownCost ? prices([s.low, s.minimum ? s.low : s.high]) : null
	};
}
async function estimate(data, load = download, compare = false) {
	const snapshot = {
		...data,
		trip: {
			revision: data.revision,
			board: data.board
		}
	};
	const active = /* @__PURE__ */ new Set();
	let run, bike;
	const road = async (l, mode) => {
		if (!mode || !l.profile || !l.a.point || !l.b.point) return;
		try {
			run ??= graph(unpack(await load("roads")));
			if (mode === "motorcycle") bike ??= unpack(await load("moto-v1"));
			return run({
				a: l.a.point,
				b: l.b.point,
				mode
			}, bike);
		} catch {
			return;
		}
	};
	const days = [];
	for (const [n, d] of sharedPlan(snapshot).days.entries()) {
		const legs = [];
		for (const l of savedLegs(snapshot, n, d.legs)) {
			const mode = l.selected;
			if (l.decision) active.add(l.code);
			const result = await road(l, mode);
			const reason = result ? null : l.reason || "road_estimate_unavailable";
			const options = [];
			if (compare && l.profile) for (const option of [
				"walk",
				"drive",
				"motorcycle"
			]) {
				const route = option === mode ? result : await road(l, option);
				const est = route ? portion({
					...l,
					selected: option,
					decision: void 0
				}, route) : null;
				options.push({
					mode: option,
					recommended_depart: suggest(l.departure?.due, est?.minutes),
					minutes: est?.minutes ?? null,
					meters: route?.meters ?? null,
					snap: route?.snap ?? null,
					estimate: prices(est?.cost),
					eta: eta(l.decision?.depart, est?.minutes * 60)?.clock ?? null
				});
			}
			const part = portion(l, result);
			legs.push({
				reference_only: l.b.source === "참고 위치",
				origin: l.departure,
				recommended_depart: suggest(l.departure?.due, part.minutes),
				key: l.code,
				options: compare ? options : void 0,
				from: l.a.name,
				to: l.b.name,
				mode: mode ?? null,
				depart: l.decision?.depart || null,
				...part,
				estimate: prices(part.cost),
				meters: result?.meters ?? null,
				snap: result?.snap ?? null,
				eta: eta(l.decision?.depart, part.minutes * 60)?.clock ?? null,
				reason: mode || !l.profile ? reason : null
			});
		}
		days.push({
			date: d.date,
			origin: d.origin,
			legs,
			total: totals(legs)
		});
	}
	return {
		revision: data.revision,
		timezone: data.timezone,
		estimated: true,
		live_traffic: false,
		krw_per_thb: 39.46,
		travelers: 2,
		motorcycles: 2,
		days,
		total: totals(days.flatMap((d) => d.legs)),
		unmatched: Object.keys(data.board).filter((k) => !active.has(k))
	};
}
async function watch(query, start, emit, stopAfter = 0) {
	const ctx = await query("context");
	let cursor = start ?? ctx.revision, busy = false, pending = false, ended = false, timer, poll, timeout, connected = false;
	const client = new import_main.RealtimeClient(endpoint.replace("https:", "wss:") + "/realtime/v1", {
		params: { apikey: pub },
		logger: () => {}
	});
	return new Promise((resolve, reject) => {
		const finish = async (err) => {
			if (ended) return;
			ended = true;
			clearInterval(poll);
			clearTimeout(timer);
			clearTimeout(timeout);
			await client.removeAllChannels();
			err ? reject(err) : resolve();
		};
		async function sync() {
			if (ended) return;
			if (busy) {
				pending = true;
				return;
			}
			busy = true;
			try {
				do {
					pending = false;
					const batch = await query("changes", { since_revision: cursor });
					if (ended) return;
					if (batch.resync_required) {
						emit({
							resync_required: true,
							revision: batch.revision
						});
						return finish(Error("resync"));
					}
					if (batch.events.length) emit(batch);
					cursor = batch.next_revision;
					pending ||= batch.has_more;
				} while (pending && !ended);
			} catch (e) {
				if (/HTTP (400|401|403)|key/.test(e.message)) return finish(e);
				emit({
					sync: "retrying",
					cursor
				});
			} finally {
				busy = false;
			}
		}
		const wake = () => {
			if (stopAfter) emit({ signal: "wake" });
			if (!timer && !ended) timer = setTimeout(() => {
				timer = null;
				sync();
			}, 300);
		};
		poll = setInterval(sync, 45e3);
		if (stopAfter) timeout = setTimeout(() => finish(connected ? null : Error("socket")), stopAfter);
		client.channel(ctx.wake_topic).on("broadcast", { event: "wake" }, wake).subscribe((status) => {
			if (ended) return;
			connected = status === "SUBSCRIBED";
			emit({
				subscription: status,
				cursor
			});
			if (connected) sync();
		});
		sync();
	});
}
async function main(query = rpc, load = download, args = process.argv.slice(2)) {
	const [command = "context", arg] = args;
	const feed = (since = 0) => query("discussions", {
		req: crypto.randomUUID(),
		cmd: {
			action: "read",
			since
		}
	});
	const view = command === "compare" ? "transport" : command;
	const out = (x) => console.log(JSON.stringify(x));
	const cursor = arg == null ? void 0 : Number(arg);
	if (arg != null && (!Number.isSafeInteger(cursor) || cursor < 0)) throw Error("cursor");
	if (view === "discussions") return out(await feed(cursor));
	if (view === "discussion-watch") return watch((method, args) => method === "context" ? query("context") : feed(args.since_revision), cursor ?? (await feed(0)).revision, out);
	if (view === "watch" || view === "probe") return watch(query, cursor, out, view === "probe" ? 6e3 : 0);
	if (!views.includes(view) || view === "changes" && cursor == null) throw Error("view");
	const data = await query(view, view === "changes" ? { since_revision: cursor } : view === "shopping" || view === "guide" ? {
		req: crypto.randomUUID(),
		cmd: { action: "read" }
	} : {});
	if (view === "transport" && data.days.some((d) => !("lodging" in d))) {
		const [context, details] = await Promise.all([query("context"), query("itinerary")]);
		if (context.revision !== data.revision || details.trip.revision !== data.revision) throw Error("resync");
		for (const d of data.days) {
			const found = details.days.find((x) => x.id === d.id);
			d.lodging = context.days.find((x) => x.day_id === d.id)?.lodging;
			d.timezone = found?.timezone;
		}
		const items = new Map(details.items.map((i) => [i.id, i]));
		for (const i of data.items) {
			i.kind = items.get(i.id)?.kind;
			i.timezone = items.get(i.id)?.timezone;
		}
	}
	if (view === "context") delete data.wake_topic;
	out(view === "transport" ? await estimate(data, load, command === "compare") : data);
}
function fail(e) {
	console.error(/^(HTTP [0-9]{3}|resync|cursor|socket|view|check key)$/.test(e.message) ? e.message : "agent read failed");
	process.exitCode = 1;
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main().catch(fail);
export { estimate, fail, main, watch };

/*
zod/LICENSE
MIT License

Copyright (c) 2025 Colin McDonnell

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

@supabase/realtime-js/LICENSE
MIT License

Copyright (c) 2020 Supabase

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

@supabase/phoenix/LICENSE.md
# MIT License

Copyright (c) 2014 Chris McCord

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

tslib/LICENSE.txt
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
*/
