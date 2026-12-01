var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// node_modules/@imagemagick/magick-wasm/dist/index.js
function e(e30) {
  return e30 instanceof Int8Array || e30 instanceof Uint8Array || e30 instanceof Uint8ClampedArray;
}
var t = class {
  constructor(e30, t3) {
    __publicField(this, "fileName");
    __publicField(this, "data");
    this.fileName = e30, this.data = t3;
  }
};
var n = { XmlResourceFiles: {
  log: '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE logmap [\n<!ELEMENT logmap (log)+>\n<!ELEMENT log (#PCDATA)>\n<!ATTLIST log events CDATA #IMPLIED>\n<!ATTLIST log output CDATA #IMPLIED>\n<!ATTLIST log filename CDATA #IMPLIED>\n<!ATTLIST log generations CDATA #IMPLIED>\n<!ATTLIST log limit CDATA #IMPLIED>\n<!ATTLIST log format CDATA #IMPLIED>\n]>\n<logmap>\n  <log events="None"/>\n  <log output="Debug"/>\n  <log filename="Magick-%g.log"/>\n  <log generations="3"/>\n  <log limit="2000"/>\n  <log format="%t %r %u %v %d %c[%p]: %m/%f/%l/%d\n  %e"/>\n</logmap>\n',
  policy: '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE policymap [\n<!ELEMENT policymap (policy)*>\n<!ATTLIST policymap xmlns CDATA #FIXED "">\n<!ELEMENT policy EMPTY>\n<!ATTLIST policy xmlns CDATA #FIXED "">\n<!ATTLIST policy domain NMTOKEN #REQUIRED>\n<!ATTLIST policy name NMTOKEN #IMPLIED>\n<!ATTLIST policy pattern CDATA #IMPLIED>\n<!ATTLIST policy rights NMTOKEN #IMPLIED>\n<!ATTLIST policy stealth NMTOKEN #IMPLIED>\n<!ATTLIST policy value CDATA #IMPLIED>\n]>\n<policymap>\n  <policy domain="cache" name="shared-secret" value="passphrase"/>\n  <policy domain="coder" rights="none" pattern="EPHEMERAL" />\n  <policy domain="coder" rights="none" pattern="MVG" />\n  <policy domain="coder" rights="none" pattern="MSL" />\n  <policy domain="path" rights="none" pattern="@*" />\n  <policy domain="path" rights="none" pattern="|*" />\n</policymap>\n'
} };
var _a;
var r = (_a = class {
  constructor() {
    __publicField(this, "log");
    __publicField(this, "policy");
    this.log = new t("log.xml", n.XmlResourceFiles.log), this.policy = new t("policy.xml", n.XmlResourceFiles.policy);
  }
  *all() {
    yield this.log, yield this.policy;
  }
}, __publicField(_a, "default", new _a()), _a);
var i = class {
  constructor(e30, t3, n2) {
    __publicField(this, "format");
    __publicField(this, "name");
    __publicField(this, "value");
    this.format = e30, this.name = t3, this.value = n2;
  }
};
var a = class {
  constructor(e30) {
    __publicField(this, "format");
    this.format = e30;
  }
  createDefine(e30, t3) {
    return typeof t3 == "boolean" ? new i(this.format, e30, t3 ? "true" : "false") : typeof t3 == "string" ? new i(this.format, e30, t3) : new i(this.format, e30, t3.toString());
  }
  hasValue(e30) {
    return e30 != null;
  }
};
var o = class e2 {
  constructor(e30 = 1, t3 = 1, n2 = 0, r2 = 0, i2 = 0, a2 = 0) {
    __publicField(this, "_scaleX");
    __publicField(this, "_scaleY");
    __publicField(this, "_shearX");
    __publicField(this, "_shearY");
    __publicField(this, "_translateX");
    __publicField(this, "_translateY");
    this._scaleX = e30, this._scaleY = t3, this._shearX = n2, this._shearY = r2, this._translateX = i2, this._translateY = a2;
  }
  get scaleX() {
    return this._scaleX;
  }
  get scaleY() {
    return this._scaleY;
  }
  get shearX() {
    return this._shearX;
  }
  get shearY() {
    return this._shearY;
  }
  get translateX() {
    return this._translateX;
  }
  get translateY() {
    return this._translateY;
  }
  draw(e30) {
    e30.affine(this._scaleX, this._scaleY, this._shearX, this._shearY, this._translateX, this._translateY);
  }
  reset() {
    this._scaleX = 1, this._scaleY = 1, this._shearX = 0, this._shearY = 0, this._translateX = 0, this._translateY = 0;
  }
  transformOrigin(t3, n2) {
    let r2 = new e2();
    r2._translateX = t3, r2._translateY = n2, this.transform(r2);
  }
  transformRotation(t3) {
    let n2 = new e2();
    n2._scaleX = Math.cos(e2.normalizeAngleToRadians(t3)), n2._scaleY = Math.cos(e2.normalizeAngleToRadians(t3)), n2._shearX = -Math.sin(e2.normalizeAngleToRadians(t3)), n2._shearY = Math.sin(e2.normalizeAngleToRadians(t3)), this.transform(n2);
  }
  transformScale(t3, n2) {
    let r2 = new e2();
    r2._scaleX = t3, r2._scaleY = n2, this.transform(r2);
  }
  transformSkewX(t3) {
    let n2 = new e2();
    n2._shearX = Math.tan(e2.normalizeAngleToRadians(t3)), this.transform(n2);
  }
  transformSkewY(t3) {
    let n2 = new e2();
    n2._shearY = Math.tan(e2.normalizeAngleToRadians(t3)), this.transform(n2);
  }
  static normalizeAngleToRadians(e30) {
    let t3 = e30 / 360, n2 = Math.round(t3);
    return Math.abs(t3 - n2) === 0.5 && n2 % 2 != 0 && (n2 = t3 > 0 ? n2 - 1 : n2 + 1), Math.PI * (e30 - n2 * 360) / 180;
  }
  transform(e30) {
    let t3 = this._scaleX, n2 = this._scaleY, r2 = this._shearX, i2 = this._shearY, a2 = this._translateX, o2 = this._translateY;
    this._scaleX = t3 * e30._scaleX + i2 * e30._shearX, this._scaleY = r2 * e30._shearY + n2 * e30._scaleY, this._shearX = r2 * e30._scaleX + n2 * e30._shearX, this._shearY = t3 * e30._shearY + i2 * e30._scaleY, this._translateX = t3 * e30._translateX + i2 * e30._translateY + a2, this._translateY = r2 * e30._translateX + n2 * e30._translateY + o2;
  }
};
var s = class {
  constructor(e30) {
    __publicField(this, "_color");
    this._color = e30;
  }
  get color() {
    return this._color;
  }
  draw(e30) {
    e30.borderColor(this._color);
  }
};
var c = class {
  constructor(e30, t3, n2) {
    __publicField(this, "_x");
    __publicField(this, "_y");
    __publicField(this, "_paintMethod");
    this._x = e30, this._y = t3, this._paintMethod = n2;
  }
  get x() {
    return this._x;
  }
  get y() {
    return this._y;
  }
  get paintMethod() {
    return this._paintMethod;
  }
  draw(e30) {
    e30.color(this._x, this._y, this._paintMethod);
  }
};
var l = class {
  constructor(e30) {
    __publicField(this, "_color");
    this._color = e30;
  }
  get color() {
    return this._color;
  }
  draw(e30) {
    e30.fillColor(this._color);
  }
};
var u = class {
  constructor(e30) {
    __publicField(this, "_opacity");
    this._opacity = e30;
  }
  get opacity() {
    return this._opacity;
  }
  draw(e30) {
    e30.fillOpacity(this._opacity.toDouble() / 100);
  }
};
var d = class {
  constructor(e30) {
    __publicField(this, "_fillRule");
    this._fillRule = e30;
  }
  get fillRule() {
    return this._fillRule;
  }
  draw(e30) {
    e30.fillRule(this._fillRule);
  }
};
var f = class {
  constructor(e30) {
    __publicField(this, "_pointSize");
    this._pointSize = e30;
  }
  get pointSize() {
    return this._pointSize;
  }
  draw(e30) {
    e30.fontPointSize(this._pointSize);
  }
};
var p = class {
  constructor(e30, t3) {
    __publicField(this, "eventType");
    __publicField(this, "message");
    this.eventType = e30, this.message = t3 ?? "";
  }
};
var m = {
  Undefined: 0,
  Activate: 1,
  Associate: 2,
  Background: 3,
  Copy: 4,
  Deactivate: 5,
  Discrete: 6,
  Disassociate: 7,
  Extract: 8,
  Off: 9,
  On: 10,
  Opaque: 11,
  Remove: 12,
  Set: 13,
  Shape: 14,
  Transparent: 15,
  OffIfOpaque: 16
};
var h = {
  Red: 0,
  Cyan: 0,
  Gray: 0,
  Green: 1,
  Magenta: 1,
  Blue: 2,
  Yellow: 2,
  Black: 3,
  Alpha: 4,
  Index: 5,
  Meta0: 10,
  Meta1: 11,
  Meta2: 12,
  Meta3: 13,
  Meta4: 14,
  Meta5: 15,
  Meta6: 16,
  Meta7: 17,
  Meta8: 18,
  Meta9: 19,
  Meta10: 20,
  Meta11: 21,
  Meta12: 22,
  Meta13: 23,
  Meta14: 24,
  Meta15: 25,
  Meta16: 26,
  Meta17: 27,
  Meta18: 28,
  Meta19: 29,
  Meta20: 30,
  Meta21: 31,
  Meta22: 32,
  Meta23: 33,
  Meta24: 34,
  Meta25: 35,
  Meta26: 36,
  Meta27: 37,
  Meta28: 38,
  Meta29: 39,
  Meta30: 40,
  Meta31: 41,
  Meta32: 42,
  Meta33: 43,
  Meta34: 44,
  Meta35: 45,
  Meta36: 46,
  Meta37: 47,
  Meta38: 48,
  Meta39: 49,
  Meta40: 50,
  Meta41: 51,
  Meta42: 52,
  Meta43: 53,
  Meta44: 54,
  Meta45: 55,
  Meta46: 56,
  Meta47: 57,
  Meta48: 58,
  Meta49: 59,
  Meta50: 60,
  Meta51: 61,
  Meta52: 62,
  Composite: 64
};
var g = {
  Undefined: 0,
  Red: 1,
  Gray: 1,
  Cyan: 1,
  Green: 2,
  Magenta: 2,
  Blue: 4,
  Yellow: 4,
  Black: 8,
  Alpha: 16,
  Opacity: 16,
  Index: 32,
  Composite: 31,
  TrueAlpha: 256,
  get RGB() {
    return this.Red | this.Green | this.Blue;
  },
  get CMYK() {
    return this.Cyan | this.Magenta | this.Yellow | this.Black;
  },
  get CMYKA() {
    return this.Cyan | this.Magenta | this.Yellow | this.Black | this.Alpha;
  },
  Meta0: 1 << h.Meta0,
  Meta1: 1 << h.Meta1,
  Meta2: 1 << h.Meta2,
  Meta3: 1 << h.Meta3,
  Meta4: 1 << h.Meta4,
  Meta5: 1 << h.Meta5,
  Meta6: 1 << h.Meta6,
  Meta7: 1 << h.Meta7,
  Meta8: 1 << h.Meta8,
  Meta9: 1 << h.Meta9,
  Meta10: 1 << h.Meta10,
  Meta11: 1 << h.Meta11,
  Meta12: 1 << h.Meta12,
  Meta13: 1 << h.Meta13,
  Meta14: 1 << h.Meta14,
  Meta15: 1 << h.Meta15,
  Meta16: 1 << h.Meta16,
  Meta17: 1 << h.Meta17,
  Meta18: 1 << h.Meta18,
  Meta19: 1 << h.Meta19,
  Meta20: 1 << h.Meta20,
  Meta21: 1 << h.Meta21,
  All: 134217727
};
var ee = class {
  constructor(e30, t3, n2, r2) {
    __publicField(this, "red");
    __publicField(this, "green");
    __publicField(this, "blue");
    __publicField(this, "white");
    this.red = e30, this.green = t3, this.blue = n2, this.white = r2;
  }
};
var _ = {
  Undefined: 0,
  CMY: 1,
  CMYK: 2,
  Gray: 3,
  HCL: 4,
  HCLp: 5,
  HSB: 6,
  HSI: 7,
  HSL: 8,
  HSV: 9,
  HWB: 10,
  Lab: 11,
  LCH: 12,
  LCHab: 13,
  LCHuv: 14,
  Log: 15,
  LMS: 16,
  Luv: 17,
  OHTA: 18,
  Rec601YCbCr: 19,
  Rec709YCbCr: 20,
  RGB: 21,
  scRGB: 22,
  sRGB: 23,
  Transparent: 24,
  XyY: 25,
  XYZ: 26,
  YCbCr: 27,
  YCC: 28,
  YDbDr: 29,
  YIQ: 30,
  YPbPr: 31,
  YUV: 32,
  LinearGray: 33,
  Jzazbz: 34,
  DisplayP3: 35,
  Adobe98: 36,
  ProPhoto: 37,
  Oklab: 38,
  Oklch: 39,
  CAT02LMSC: 40
};
var te = {
  [_.Undefined]: "Undefined",
  [_.CMY]: "CMY",
  [_.CMYK]: "CMYK",
  [_.Gray]: "Gray",
  [_.HCL]: "HCL",
  [_.HCLp]: "HCLp",
  [_.HSB]: "HSB",
  [_.HSI]: "HSI",
  [_.HSL]: "HSL",
  [_.HSV]: "HSV",
  [_.HWB]: "HWB",
  [_.Lab]: "Lab",
  [_.LCH]: "LCH",
  [_.LCHab]: "LCHab",
  [_.LCHuv]: "LCHuv",
  [_.Log]: "Log",
  [_.LMS]: "LMS",
  [_.Luv]: "Luv",
  [_.OHTA]: "OHTA",
  [_.Rec601YCbCr]: "Rec601YCbCr",
  [_.Rec709YCbCr]: "Rec709YCbCr",
  [_.RGB]: "RGB",
  [_.scRGB]: "scRGB",
  [_.sRGB]: "sRGB",
  [_.Transparent]: "Transparent",
  [_.XyY]: "XyY",
  [_.XYZ]: "XYZ",
  [_.YCbCr]: "YCbCr",
  [_.YCC]: "YCC",
  [_.YDbDr]: "YDbDr",
  [_.YIQ]: "YIQ",
  [_.YPbPr]: "YPbPr",
  [_.YUV]: "YUV",
  [_.LinearGray]: "LinearGray",
  [_.Jzazbz]: "Jzazbz",
  [_.DisplayP3]: "DisplayP3",
  [_.Adobe98]: "Adobe98",
  [_.ProPhoto]: "ProPhoto",
  [_.Oklab]: "Oklab",
  [_.Oklch]: "Oklch",
  [_.CAT02LMSC]: "CAT02LMS"
};
var ne = class {
  constructor() {
    __publicField(this, "colorSpace", _.Undefined);
    __publicField(this, "copyright", null);
    __publicField(this, "description", null);
    __publicField(this, "manufacturer", null);
    __publicField(this, "model", null);
  }
};
var re = class {
  constructor(e30) {
    __publicField(this, "_data");
    __publicField(this, "_index");
    __publicField(this, "isLittleEndian");
    this._data = e30, this._index = 0, this.isLittleEndian = false;
  }
  get index() {
    return this._index;
  }
  readLong() {
    return this.canRead(4) ? this.isLittleEndian ? this.readLongLSB() : this.readLongMSB() : null;
  }
  readString(e30) {
    if (e30 == 0) return "";
    if (!this.canRead(e30)) return null;
    let t3 = new TextDecoder("utf-8").decode(this._data.subarray(this._index, this._index + e30)), n2 = t3.indexOf("\0");
    return n2 != -1 && (t3 = t3.substring(0, n2)), this._index += e30, t3;
  }
  seek(e30) {
    return e30 >= this._data.length ? false : (this._index = e30, true);
  }
  skip(e30) {
    return this._index + e30 >= this._data.length ? false : (this._index += e30, true);
  }
  canRead(e30) {
    return e30 > this._data.length ? false : this._index + e30 <= this._data.length;
  }
  readLongLSB() {
    let e30 = this._data[this._index];
    return e30 |= this._data[this._index + 1] << 8, e30 |= this._data[this._index + 2] << 16, e30 |= this._data[this._index + 3] << 24, this._index += 4, e30;
  }
  readLongMSB() {
    let e30 = this._data[this._index] << 24;
    return e30 |= this._data[this._index + 1] << 16, e30 |= this._data[this._index + 2] << 8, e30 |= this._data[this._index + 3], this._index += 4, e30;
  }
};
var v = class e3 {
  constructor(e30) {
    __publicField(this, "_data", new ne());
    __publicField(this, "_reader");
    this._reader = new re(e30);
  }
  static read(t3) {
    let n2 = new e3(t3);
    return n2.readColorSpace(), n2.readTagTable(), n2._data;
  }
  readColorSpace() {
    this._reader.seek(16);
    let e30 = this._reader.readString(4);
    e30 != null && (this._data.colorSpace = this.determineColorSpace(e30.trimEnd()));
  }
  determineColorSpace(e30) {
    switch (e30) {
      case "CMY":
        return _.CMY;
      case "CMYK":
        return _.CMYK;
      case "GRAY":
        return _.Gray;
      case "HSL":
        return _.HSL;
      case "HSV":
        return _.HSV;
      case "Lab":
        return _.Lab;
      case "Luv":
        return _.Luv;
      case "RGB":
        return _.sRGB;
      case "XYZ":
        return _.XYZ;
      case "YCbr":
        return _.YCbCr;
      default:
        return _.Undefined;
    }
  }
  readTagTable() {
    if (!this._reader.seek(128)) return;
    let e30 = this._reader.readLong();
    if (e30 != null) for (let t3 = 0; t3 < e30; t3++) switch (this._reader.readLong()) {
      case 1668313716:
        this._data.copyright = this.readTag();
        break;
      case 1684370275:
        this._data.description = this.readTag();
        break;
      case 1684893284:
        this._data.manufacturer = this.readTag();
        break;
      case 1684890724:
        this._data.model = this.readTag();
        break;
      default:
        this._reader.skip(8);
    }
  }
  readTag() {
    let e30 = this._reader.readLong(), t3 = this._reader.readLong();
    if (e30 === null || t3 === null) return null;
    let n2 = this._reader.index;
    if (!this._reader.seek(e30)) return null;
    let r2 = this.readTagValue(t3);
    return this._reader.seek(n2), r2;
  }
  readTagValue(e30) {
    switch (this._reader.readString(4)) {
      case "desc":
        return this.readTextDescriptionTypeValue();
      case "text":
        return this.readTextTypeValue(e30);
      default:
        return null;
    }
  }
  readTextDescriptionTypeValue() {
    if (!this._reader.skip(4)) return null;
    let e30 = this._reader.readLong();
    return e30 == null ? null : this._reader.readString(e30);
  }
  readTextTypeValue(e30) {
    return this._reader.skip(4) ? this._reader.readString(e30) : null;
  }
};
var ie = class {
  constructor(e30, t3) {
    __publicField(this, "name");
    __publicField(this, "data");
    this.name = e30, this.data = t3;
  }
};
var ae = class extends ie {
  constructor(e30) {
    super("icc", e30);
    __publicField(this, "_data");
  }
  get colorSpace() {
    return this.initialize(), this._data.colorSpace;
  }
  get copyright() {
    return this.initialize(), this._data.copyright;
  }
  get description() {
    return this.initialize(), this._data.description;
  }
  get manufacturer() {
    return this.initialize(), this._data.manufacturer;
  }
  get model() {
    return this.initialize(), this._data.model;
  }
  initialize() {
    this._data || (this._data = v.read(this.data));
  }
};
var oe = {
  HighRes: 0,
  Quantum: 1
};
var se = class e4 {
  constructor(e30, t3) {
    __publicField(this, "difference");
    __publicField(this, "distortion");
    this.distortion = e30, this.difference = t3;
  }
  static _create(t3, n2) {
    return new e4(t3, n2);
  }
};
var ce = class {
  constructor(e30) {
    __publicField(this, "metric");
    __publicField(this, "highlightColor");
    __publicField(this, "lowlightColor");
    __publicField(this, "masklightColor");
    this.metric = e30;
  }
  _setArtifacts(e30) {
    this.highlightColor !== void 0 && e30.setArtifact("compare:highlight-color", this.highlightColor), this.lowlightColor !== void 0 && e30.setArtifact("compare:lowlight-color", this.lowlightColor), this.masklightColor !== void 0 && e30.setArtifact("compare:masklight-color", this.masklightColor);
  }
};
var le = {
  Undefined: 0,
  Alpha: 1,
  Atop: 2,
  Blend: 3,
  Blur: 4,
  Bumpmap: 5,
  ChangeMask: 6,
  Clear: 7,
  ColorBurn: 8,
  ColorDodge: 9,
  Colorize: 10,
  CopyBlack: 11,
  CopyBlue: 12,
  Copy: 13,
  CopyCyan: 14,
  CopyGreen: 15,
  CopyMagenta: 16,
  CopyAlpha: 17,
  CopyRed: 18,
  CopyYellow: 19,
  Darken: 20,
  DarkenIntensity: 21,
  Difference: 22,
  Displace: 23,
  Dissolve: 24,
  Distort: 25,
  DivideDst: 26,
  DivideSrc: 27,
  DstAtop: 28,
  Dst: 29,
  DstIn: 30,
  DstOut: 31,
  DstOver: 32,
  Exclusion: 33,
  HardLight: 34,
  HardMix: 35,
  Hue: 36,
  In: 37,
  Intensity: 38,
  Lighten: 39,
  LightenIntensity: 40,
  LinearBurn: 41,
  LinearDodge: 42,
  LinearLight: 43,
  Luminize: 44,
  Mathematics: 45,
  MinusDst: 46,
  MinusSrc: 47,
  Modulate: 48,
  ModulusAdd: 49,
  ModulusSubtract: 50,
  Multiply: 51,
  No: 52,
  Out: 53,
  Over: 54,
  Overlay: 55,
  PegtopLight: 56,
  PinLight: 57,
  Plus: 58,
  Replace: 59,
  Saturate: 60,
  Screen: 61,
  SoftLight: 62,
  SrcAtop: 63,
  Src: 64,
  SrcIn: 65,
  SrcOut: 66,
  SrcOver: 67,
  Threshold: 68,
  VividLight: 69,
  Xor: 70,
  Stereo: 71,
  Freeze: 72,
  Interpolate: 73,
  Negate: 74,
  Reflect: 75,
  SoftBurn: 76,
  SoftDodge: 77,
  Stamp: 78,
  RMSE: 79,
  SaliencyBlend: 80,
  SeamlessBlend: 81
};
var ue = {
  Warning: 300,
  ResourceLimitWarning: 300,
  TypeWarning: 305,
  OptionWarning: 310,
  DelegateWarning: 315,
  MissingDelegateWarning: 320,
  CorruptImageWarning: 325,
  FileOpenWarning: 330,
  BlobWarning: 335,
  StreamWarning: 340,
  CacheWarning: 345,
  CoderWarning: 350,
  FilterWarning: 352,
  ModuleWarning: 355,
  DrawWarning: 360,
  ImageWarning: 365,
  WandWarning: 370,
  RandomWarning: 375,
  XServerWarning: 380,
  MonitorWarning: 385,
  RegistryWarning: 390,
  ConfigureWarning: 395,
  PolicyWarning: 399,
  Error: 400,
  ResourceLimitError: 400,
  TypeError: 405,
  OptionError: 410,
  DelegateError: 415,
  MissingDelegateError: 420,
  CorruptImageError: 425,
  FileOpenError: 430,
  BlobError: 435,
  StreamError: 440,
  CacheError: 445,
  CoderError: 450,
  FilterError: 452,
  ModuleError: 455,
  DrawError: 460,
  ImageError: 465,
  WandError: 470,
  RandomError: 475,
  XServerError: 480,
  MonitorError: 485,
  RegistryError: 490,
  ConfigureError: 495,
  PolicyError: 499
};
var y = class extends Error {
  constructor(e30, t3 = ue.Error) {
    super(e30);
    __publicField(this, "_relatedErrors", []);
    __publicField(this, "severity");
    this.severity = t3;
  }
  get relatedErrors() {
    return this._relatedErrors;
  }
  _setRelatedErrors(e30) {
    this._relatedErrors = e30;
  }
};
var de = class {
  static get depth() {
    return Number(U._api._Quantum_Depth_Get());
  }
  static get max() {
    return U._api._Quantum_Max_Get();
  }
};
function b(e30) {
  return +!!e30;
}
function x(e30) {
  return e30 === 1;
}
function S(e30, t3) {
  return e30 === U._api._NullPointer ? t3 ?? null : fe(e30);
}
function fe(e30) {
  return U._api.UTF8ToString(Number(e30));
}
function pe(e30, t3) {
  let n2 = S(t3);
  return e30._MagickMemory_Relinquish(t3), n2;
}
function C(e30, t3, n2) {
  let r2 = e30.lengthBytesUTF8(t3) + 1, i2 = e30._malloc(r2);
  try {
    return e30.stringToUTF8(t3, i2, r2), n2(e30._CastToSize(i2));
  } finally {
    e30._free(i2);
  }
}
function w(e30, t3) {
  return e30 === null ? t3(U._api._NullPointer) : C(U._api, e30, t3);
}
var T = class e5 {
  constructor(e30, t3, n2, r2, i2) {
    __publicField(this, "r", 0);
    __publicField(this, "g", 0);
    __publicField(this, "b", 0);
    __publicField(this, "a", 0);
    __publicField(this, "k", 0);
    __publicField(this, "isCmyk", false);
    if (e30 !== void 0) {
      if (typeof e30 == "string") {
        let t4 = U._api._NullPointer;
        try {
          t4 = U._api._MagickColor_Create(), w(e30, (e31) => {
            if (U._api._MagickColor_Initialize(t4, e31) === 0) throw new y("invalid color specified");
            this.initialize(t4);
          });
        } finally {
          U._api._free(Number(t4));
        }
      } else this.r = e30, this.g = t3 ?? 0, this.b = n2 ?? 0, i2 === void 0 ? this.a = r2 ?? de.max : (this.k = r2 ?? 0, this.a = i2, this.isCmyk = true);
    }
  }
  static _create(t3) {
    let n2 = new e5();
    return n2.initialize(t3), n2;
  }
  fuzzyEquals(e30, t3) {
    return e30 == this || this._use((n2) => e30._use((e31) => x(U._api._MagickColor_FuzzyEquals(n2, e31, t3._toQuantum()))));
  }
  toShortString() {
    return this.a === de.max ? this.isCmyk ? `cmyka(${this.r},${this.g},${this.b},${this.k})` : `#${this.toHex(this.r)}${this.toHex(this.g)}${this.toHex(this.b)}` : this.toString();
  }
  toString() {
    return this.isCmyk ? `cmyka(${this.r},${this.g},${this.b},${this.k},${(this.a / de.max).toFixed(4)})` : `#${this.toHex(this.r)}${this.toHex(this.g)}${this.toHex(this.b)}${this.toHex(this.a)}`;
  }
  _use(e30) {
    let t3 = U._api._NullPointer;
    try {
      return t3 = U._api._MagickColor_Create(), U._api._MagickColor_Red_Set(t3, this.r), U._api._MagickColor_Green_Set(t3, this.g), U._api._MagickColor_Blue_Set(t3, this.b), U._api._MagickColor_Alpha_Set(t3, this.a), this.isCmyk ? (U._api._MagickColor_Black_Set(t3, this.k), U._api._MagickColor_IsCMYK_Set(t3, 1)) : U._api._MagickColor_IsCMYK_Set(t3, 0), e30(t3);
    } finally {
      U._api._MagickColor_Dispose(t3);
    }
  }
  initialize(e30) {
    this.r = U._api._MagickColor_Red_Get(e30), this.g = U._api._MagickColor_Green_Get(e30), this.b = U._api._MagickColor_Blue_Get(e30), this.a = U._api._MagickColor_Alpha_Get(e30), this.isCmyk = x(U._api._MagickColor_IsCMYK_Get(e30)), this.isCmyk && (this.k = U._api._MagickColor_Black_Get(e30));
  }
  toHex(e30) {
    return e30.toString(16).padStart(2, "0");
  }
};
var me = /* @__PURE__ */ (function(e30) {
  return e30[e30.NoValue = 0] = "NoValue", e30[e30.PercentValue = 4096] = "PercentValue", e30[e30.IgnoreAspectRatio = 8192] = "IgnoreAspectRatio", e30[e30.Less = 16384] = "Less", e30[e30.Greater = 32768] = "Greater", e30[e30.FillArea = 65536] = "FillArea", e30[e30.LimitPixels = 131072] = "LimitPixels", e30[e30.AspectRatio = 1048576] = "AspectRatio", e30;
})({});
function E(e30) {
  return U._api._CastToSize(e30);
}
var D = class e6 {
  constructor(e30, t3, n2, r2) {
    __publicField(this, "_includeXyInToString");
    __publicField(this, "_width", 0);
    __publicField(this, "_height", 0);
    __publicField(this, "_x", 0);
    __publicField(this, "_y", 0);
    __publicField(this, "_aspectRatio", false);
    __publicField(this, "_fillArea", false);
    __publicField(this, "_greater", false);
    __publicField(this, "_isPercentage", false);
    __publicField(this, "_ignoreAspectRatio", false);
    __publicField(this, "_less", false);
    __publicField(this, "_limitPixels", false);
    if (typeof e30 == "string") {
      this._includeXyInToString = e30.indexOf("+") >= 0 || e30.indexOf("-") >= 0;
      let t4 = U._api._MagickGeometry_Create();
      try {
        w(e30, (n3) => {
          let r3 = U._api._MagickGeometry_Initialize(t4, n3);
          if (r3 === me.NoValue) throw new y("invalid geometry specified");
          this.hasFlag(r3, me.AspectRatio) ? this.initializeFromAspectRation(t4, e30) : this.initialize(t4, r3);
        });
      } finally {
        U._api._MagickGeometry_Dispose(t4);
      }
    } else {
      if (n2 !== void 0 && r2 !== void 0 ? (this._width = n2, this._height = r2, this._x = e30, this._y = t3 ?? 0, this._includeXyInToString = true) : (this._width = e30, this._height = t3 ?? this._width, this._x = 0, this._y = 0, this._includeXyInToString = false), this._width < 0) throw new y("negative width is not allowed");
      if (this._height < 0) throw new y("negative height is not allowed");
    }
  }
  get aspectRatio() {
    return this._aspectRatio;
  }
  get fillArea() {
    return this._fillArea;
  }
  set fillArea(e30) {
    this._fillArea = e30;
  }
  get greater() {
    return this._greater;
  }
  set greater(e30) {
    this._greater = e30;
  }
  get height() {
    return this._height;
  }
  set height(e30) {
    this._height = e30;
  }
  get ignoreAspectRatio() {
    return this._ignoreAspectRatio;
  }
  set ignoreAspectRatio(e30) {
    this._ignoreAspectRatio = e30;
  }
  get isPercentage() {
    return this._isPercentage;
  }
  set isPercentage(e30) {
    this._isPercentage = e30;
  }
  get less() {
    return this._less;
  }
  set less(e30) {
    this._less = e30;
  }
  get limitPixels() {
    return this._limitPixels;
  }
  set limitPixels(e30) {
    this._limitPixels = e30;
  }
  get width() {
    return this._width;
  }
  set width(e30) {
    this._width = e30;
  }
  get x() {
    return this._x;
  }
  set x(e30) {
    this._x = e30;
  }
  get y() {
    return this._y;
  }
  set y(e30) {
    this._y = e30;
  }
  toString() {
    if (this._aspectRatio) return this._width + ":" + this._height;
    let e30 = "";
    return this._width == 0 && this._height == 0 ? e30 += "0x0" : (this._width > 0 && (e30 += this._width.toString()), this._height > 0 ? e30 += "x" + this._height.toString() : e30 += "x"), (this._x != 0 || this._y != 0 || this._includeXyInToString) && (this._x >= 0 && (e30 += "+"), e30 += this._x, this.y >= 0 && (e30 += "+"), e30 += this.y), this._fillArea && (e30 += "^"), this._greater && (e30 += ">"), this._isPercentage && (e30 += "%"), this._ignoreAspectRatio && (e30 += "!"), this._less && (e30 += "<"), this._limitPixels && (e30 += "@"), e30;
  }
  static _fromRectangle(t3) {
    if (t3 === U._api._NullPointer) throw new y("unable to allocate memory");
    try {
      let n2 = Number(U._api._MagickRectangle_Width_Get(t3)), r2 = Number(U._api._MagickRectangle_Height_Get(t3)), i2 = Number(U._api._MagickRectangle_X_Get(t3)), a2 = Number(U._api._MagickRectangle_Y_Get(t3));
      return new e6(i2, a2, n2, r2);
    } finally {
      U._api._MagickRectangle_Dispose(t3);
    }
  }
  _toRectangle(e30) {
    let t3 = U._api._MagickRectangle_Create();
    if (t3 === U._api._NullPointer) throw new y("unable to allocate memory");
    try {
      return U._api._MagickRectangle_Width_Set(t3, E(this._width)), U._api._MagickRectangle_Height_Set(t3, E(this._height)), U._api._MagickRectangle_X_Set(t3, E(this._x)), U._api._MagickRectangle_Y_Set(t3, E(this._y)), e30(t3);
    } finally {
      U._api._MagickRectangle_Dispose(t3);
    }
  }
  initialize(e30, t3) {
    this._width = Number(U._api._MagickGeometry_Width_Get(e30)), this._height = Number(U._api._MagickGeometry_Height_Get(e30)), this._x = Number(U._api._MagickGeometry_X_Get(e30)), this._y = Number(U._api._MagickGeometry_Y_Get(e30)), this._ignoreAspectRatio = this.hasFlag(t3, me.IgnoreAspectRatio), this._isPercentage = this.hasFlag(t3, me.PercentValue), this._fillArea = this.hasFlag(t3, me.FillArea), this._greater = this.hasFlag(t3, me.Greater), this._less = this.hasFlag(t3, me.Less), this._limitPixels = this.hasFlag(t3, me.LimitPixels);
  }
  initializeFromAspectRation(e30, t3) {
    this._aspectRatio = true;
    let n2 = t3.split(":");
    this._width = this.parseNumber(n2[0]), this._height = this.parseNumber(n2[1]), this._x = Number(U._api._MagickGeometry_X_Get(e30)), this._y = Number(U._api._MagickGeometry_Y_Get(e30));
  }
  parseNumber(e30) {
    let t3 = 0;
    for (; t3 < e30.length && !this.isNumber(e30[t3]); ) t3++;
    let n2 = t3;
    for (; t3 < e30.length && this.isNumber(e30[t3]); ) t3++;
    return parseInt(e30.substr(n2, t3 - n2));
  }
  isNumber(e30) {
    return e30 >= "0" && e30 <= "9";
  }
  hasFlag(e30, t3) {
    return (e30 & t3) === t3;
  }
};
var he = class e7 {
  constructor(e30, t3) {
    __publicField(this, "x");
    __publicField(this, "y");
    this.x = e30, this.y = t3 ?? e30;
  }
  static _create(t3) {
    return t3 === U._api._NullPointer ? new e7(0, 0) : new e7(U._api._PointInfo_X_Get(t3), U._api._PointInfo_Y_Get(t3));
  }
};
var O = class e8 {
  constructor(e30) {
    __publicField(this, "area");
    __publicField(this, "centroid");
    __publicField(this, "color");
    __publicField(this, "height");
    __publicField(this, "id");
    __publicField(this, "width");
    __publicField(this, "x");
    __publicField(this, "y");
    this.area = Number(U._api._ConnectedComponent_GetArea(e30)), this.centroid = he._create(U._api._ConnectedComponent_GetCentroid(e30)), this.color = T._create(U._api._ConnectedComponent_GetColor(e30)), this.height = Number(U._api._ConnectedComponent_GetHeight(e30)), this.id = Number(U._api._ConnectedComponent_GetId(e30)), this.width = Number(U._api._ConnectedComponent_GetWidth(e30)), this.x = Number(U._api._ConnectedComponent_GetX(e30)), this.y = Number(U._api._ConnectedComponent_GetY(e30));
  }
  static _create(t3, n2) {
    let r2 = [];
    if (t3 === U._api._NullPointer) return r2;
    for (let i2 = 0; i2 < n2; i2++) {
      let n3 = U._api._ConnectedComponent_GetInstance(t3, E(i2));
      n3 === U._api._NullPointer || U._api._ConnectedComponent_GetArea(n3) < 2 ** -52 || r2.push(new e8(n3));
    }
    return r2;
  }
  toGeometry() {
    return new D(this.x, this.y, this.width, this.height);
  }
};
var ge = class {
  constructor(e30) {
    __publicField(this, "angleThreshold");
    __publicField(this, "areaThreshold");
    __publicField(this, "circularityThreshold");
    __publicField(this, "connectivity");
    __publicField(this, "diameterThreshold");
    __publicField(this, "eccentricityThreshold");
    __publicField(this, "majorAxisThreshold");
    __publicField(this, "meanColor");
    __publicField(this, "minorAxisThreshold");
    __publicField(this, "perimeterThreshold");
    this.connectivity = e30;
  }
  _setArtifacts(e30) {
    this.angleThreshold !== void 0 && e30.setArtifact("connected-components:angle-threshold", this.angleThreshold.toString()), this.areaThreshold !== void 0 && e30.setArtifact("connected-components:area-threshold", this.areaThreshold.toString()), this.circularityThreshold !== void 0 && e30.setArtifact("connected-components:circularity-threshold", this.circularityThreshold.toString()), this.diameterThreshold !== void 0 && e30.setArtifact("connected-components:diameter-threshold", this.diameterThreshold.toString()), this.eccentricityThreshold !== void 0 && e30.setArtifact("connected-components:eccentricity-threshold", this.eccentricityThreshold.toString()), this.majorAxisThreshold !== void 0 && e30.setArtifact("connected-components:major-axis-threshold", this.majorAxisThreshold.toString()), this.meanColor !== void 0 && e30.setArtifact("connected-components:mean-color", this.meanColor.toString()), this.minorAxisThreshold !== void 0 && e30.setArtifact("connected-components:minor-axis-threshold", this.minorAxisThreshold.toString()), this.perimeterThreshold !== void 0 && e30.setArtifact("connected-components:perimeter-threshold", this.perimeterThreshold.toString());
  }
};
var k = {
  Undefined: 0,
  PixelsPerInch: 1,
  PixelsPerCentimeter: 2
};
var _e = class e9 {
  constructor(e30, t3, n2) {
    __publicField(this, "x");
    __publicField(this, "y");
    __publicField(this, "units");
    t3 === void 0 ? (this.x = e30, this.y = e30, this.units = k.PixelsPerInch) : n2 === void 0 ? (this.x = e30, this.y = e30, this.units = t3) : (this.x = e30, this.y = t3, this.units = n2);
  }
  toString(t3) {
    return t3 == this.units || t3 === k.Undefined || t3 === void 0 ? e9.toString(this.x, this.y, t3 ?? k.Undefined) : this.units == k.PixelsPerCentimeter && t3 == k.PixelsPerInch ? e9.toString(this.x * 2.54, this.y * 2.54, t3) : e9.toString(this.x / 2.54, this.y / 2.54, t3);
  }
  static toString(e30, t3, n2) {
    let r2 = `${e30}x${t3}`;
    switch (n2) {
      case k.PixelsPerCentimeter:
        r2 += "cm";
        break;
      case k.PixelsPerInch:
        r2 += "inch";
    }
    return r2;
  }
};
var A = class e10 {
  static _disposeAfterExecution(t3, n2) {
    try {
      let r2 = n2(t3);
      return r2 instanceof Promise ? Promise.resolve(r2).then((n3) => (t3.dispose(), e10.checkResult(t3, n3), n3)) : (t3.dispose(), e10.checkResult(t3, r2), r2);
    } catch (e30) {
      throw t3.dispose(), e30;
    }
  }
  static checkResult(e30, t3) {
    if (t3 === e30) throw new y("The result of the function cannot be the instance that has been disposed.");
    return t3;
  }
};
var ve = class {
  constructor(e30, t3, n2) {
    __publicField(this, "_pointer");
    __publicField(this, "_bytes");
    __publicField(this, "_func");
    this._pointer = e30, this._func = n2, this._bytes = U._api.HEAPU8.subarray(Number(e30), Number(e30) + t3);
  }
  func(e30) {
    return e30._bytes === void 0 ? e30._func(/* @__PURE__ */ new Uint8Array()) : e30._func(e30._bytes);
  }
  dispose() {
    this._pointer = U._api._MagickMemory_Relinquish(this._pointer);
  }
};
function ye(e30, t3) {
  if (e30.byteLength === 0) throw new y("The specified array cannot be empty");
  let n2 = 0;
  try {
    return n2 = U._api._malloc(e30.byteLength), U._api.HEAPU8.set(e30, n2), t3(E(n2));
  } finally {
    n2 !== 0 && U._api._free(n2);
  }
}
function be(e30, t3) {
  if (e30.length === 0) throw new y("The specified array cannot be empty");
  let n2 = e30.length * 8, r2 = 0;
  try {
    r2 = U._api._malloc(n2);
    let i2 = new ArrayBuffer(n2), a2 = new Float64Array(i2);
    for (let t4 = 0; t4 < e30.length; t4++) a2[t4] = e30[t4];
    return U._api.HEAPU8.set(new Int8Array(i2), r2), t3(E(r2));
  } finally {
    r2 !== 0 && U._api._free(r2);
  }
}
function xe(e30, t3) {
  if (e30.byteLength === 0) throw new y("The specified array cannot be empty");
  let n2 = 0;
  try {
    return n2 = U._api._malloc(e30.byteLength), U._api.HEAPU8.set(e30, n2), t3(E(n2));
  } finally {
    n2 !== 0 && U._api._free(n2);
  }
}
var Se = class {
  constructor(e30, t3) {
    __publicField(this, "order");
    __publicField(this, "_values");
    if (this.order = e30, !Number.isInteger(e30) || e30 < 1) throw new y("invalid order specified, value has to be at least 1");
    if (t3 !== void 0 && t3.length !== e30 * e30) throw new y("invalid number of values specified");
    this._values = t3 === void 0 ? Array(e30 * e30).fill(0) : [...t3];
  }
  getValue(e30, t3) {
    return this._values[this.getIndex(e30, t3)];
  }
  setColumn(e30, t3) {
    if (this.getIndex(e30, 0), t3.length !== this.order) throw new y("invalid length");
    for (let n2 = 0; n2 < this.order; n2++) this.setValue(e30, n2, t3[n2]);
  }
  setRow(e30, t3) {
    if (this.getIndex(0, e30), t3.length !== this.order) throw new y("invalid length");
    for (let n2 = 0; n2 < this.order; n2++) this.setValue(n2, e30, t3[n2]);
  }
  setValue(e30, t3, n2) {
    this._values[this.getIndex(e30, t3)] = n2;
  }
  toArray() {
    return [...this._values];
  }
  static _use(e30, t3) {
    return be(e30.toArray(), (n2) => {
      let r2 = U._api._DoubleMatrix_Create(n2, E(e30.order));
      if (r2 === U._api._NullPointer) throw new y("unable to allocate memory");
      try {
        return t3(r2);
      } finally {
        U._api._DoubleMatrix_Dispose(r2);
      }
    });
  }
  getIndex(e30, t3) {
    if (!Number.isInteger(e30) || e30 < 0 || e30 >= this.order) throw new y("x is out of range");
    if (!Number.isInteger(t3) || t3 < 0 || t3 >= this.order) throw new y("y is out of range");
    return t3 * this.order + e30;
  }
};
var Ce = class {
  constructor(e30, t3) {
    __publicField(this, "instance");
    __publicField(this, "type");
    this.instance = U._api._malloc(e30), this.type = t3, U._api.setValue(this.instance, 0, this.type);
  }
  free() {
    U._api._free(this.instance);
  }
  get ptr() {
    return U._api._CastToSize(this.instance);
  }
  get value() {
    return U._api._CastToSize(U._api.getValue(this.instance, this.type));
  }
};
var we = class e11 extends Ce {
  constructor() {
    super(8, "double");
  }
  static use(t3) {
    let n2 = new e11();
    try {
      return t3(n2);
    } finally {
      n2.free();
    }
  }
};
var Te = class e12 extends Ce {
  constructor() {
    super(U._api._PointerSize, "*");
  }
  static use(t3) {
    let n2 = new e12();
    try {
      return t3(n2);
    } finally {
      n2.free();
    }
  }
};
var j = class e13 {
  constructor(e30) {
    __publicField(this, "pointer");
    this.pointer = e30;
  }
  get ptr() {
    return this.pointer.ptr;
  }
  check(e30, t3) {
    return this.isError() ? t3() : e30();
  }
  static usePointer(t3, n2) {
    return Te.use((r2) => {
      let i2 = t3(r2.ptr);
      return e13.checkException(r2, i2, n2);
    });
  }
  static use(t3, n2) {
    return Te.use((r2) => {
      let i2 = t3(new e13(r2));
      return e13.checkException(r2, i2, n2);
    });
  }
  static checkException(t3, n2, r2) {
    if (!e13.isRaised(t3)) return n2;
    let i2 = e13.getErrorSeverity(t3.value);
    return i2 >= ue.Error ? e13.throw(t3, i2) : r2 === void 0 ? e13.dispose(t3) : r2(e13.createError(t3.value, i2)), n2;
  }
  isError() {
    return e13.isRaised(this.pointer) ? e13.getErrorSeverity(this.pointer.value) >= ue.Error : false;
  }
  static getErrorSeverity(e30) {
    return U._api._MagickExceptionHelper_Severity(e30);
  }
  static isRaised(e30) {
    return e30.value !== U._api._NullPointer;
  }
  static throw(t3, n2) {
    let r2 = e13.createError(t3.value, n2);
    throw e13.dispose(t3), r2;
  }
  static createError(t3, n2) {
    let r2 = new y(e13.getMessage(t3), n2), i2 = U._api._MagickExceptionHelper_RelatedCount(t3);
    if (i2 === U._api._NullPointer) return r2;
    let a2 = [];
    for (let n3 = 0; n3 < i2; n3++) {
      let r3 = U._api._MagickExceptionHelper_Related(t3, E(n3)), i3 = e13.getErrorSeverity(r3), o2 = e13.createError(r3, i3);
      a2.push(o2);
    }
    return r2._setRelatedErrors(a2), r2;
  }
  static getMessage(e30) {
    let t3 = U._api._MagickExceptionHelper_Message(e30), n2 = U._api._MagickExceptionHelper_Description(e30), r2 = S(t3, "Unknown error");
    return n2 !== U._api._NullPointer && (r2 += `(${fe(n2)})`), r2;
  }
  static dispose(e30) {
    U._api._MagickExceptionHelper_Dispose(e30.value);
  }
};
var Ee = class {
  constructor(e30, t3) {
    __publicField(this, "disposeMethod");
    __publicField(this, "instance");
    this.instance = e30, this.disposeMethod = t3;
  }
  get _instance() {
    if (this.instance !== U._api._NullPointer) return this.instance;
    throw new y("instance is disposed");
  }
  set _instance(e30) {
    this.disposeInstance(this.instance), this.instance = e30;
  }
  dispose() {
    this.instance = this.disposeInstance(this.instance);
  }
  _setInstance(e30, t3) {
    return t3.check(() => this.instance !== U._api._NullPointer && (this.dispose(), this.instance = e30, true), () => (this.disposeInstance(e30), true));
  }
  disposeInstance(e30) {
    return e30 > 0 && (this.onDispose !== void 0 && this.onDispose(), this.disposeMethod(e30)), U._api._NullPointer;
  }
};
var De = class e14 {
  constructor(e30, t3, n2, r2, i2, a2, o2) {
    __publicField(this, "ascent");
    __publicField(this, "descent");
    __publicField(this, "maxHorizontalAdvance");
    __publicField(this, "textHeight");
    __publicField(this, "textWidth");
    __publicField(this, "underlinePosition");
    __publicField(this, "underlineThickness");
    this.ascent = e30, this.descent = t3, this.maxHorizontalAdvance = n2, this.textHeight = r2, this.textWidth = i2, this.underlinePosition = a2, this.underlineThickness = o2;
  }
  static _create(t3) {
    if (t3 === U._api._NullPointer) return null;
    try {
      let n2 = U._api._TypeMetric_Ascent_Get(t3), r2 = U._api._TypeMetric_Descent_Get(t3), i2 = U._api._TypeMetric_MaxHorizontalAdvance_Get(t3), a2 = U._api._TypeMetric_TextHeight_Get(t3), o2 = U._api._TypeMetric_TextWidth_Get(t3), s2 = U._api._TypeMetric_UnderlinePosition_Get(t3), c2 = U._api._TypeMetric_UnderlineThickness_Get(t3);
      return new e14(n2, r2, i2, a2, o2, s2, c2);
    } finally {
      U._api._TypeMetric_Dispose(t3);
    }
  }
};
var Oe = class e15 extends Ee {
  constructor(e30) {
    let t3 = e30.settings._drawing._use((t4) => U._api._DrawingWand_Create(e30._instance, t4._instance)), n2 = U._api._DrawingWand_Dispose;
    super(t3, n2);
  }
  affine(e30, t3, n2, r2, i2, a2) {
    j.usePointer((o2) => {
      U._api._DrawingWand_Affine(this._instance, e30, t3, n2, r2, i2, a2, o2);
    });
  }
  borderColor(e30) {
    j.usePointer((t3) => {
      e30._use((e31) => {
        U._api._DrawingWand_BorderColor(this._instance, e31, t3);
      });
    });
  }
  color(e30, t3, n2) {
    j.usePointer((r2) => {
      U._api._DrawingWand_Color(this._instance, e30, t3, n2, r2);
    });
  }
  draw(e30) {
    e30.forEach((e31) => {
      e31.draw(this);
    }), j.usePointer((e31) => {
      U._api._DrawingWand_Render(this._instance, e31);
    });
  }
  fillColor(e30) {
    j.usePointer((t3) => {
      e30._use((e31) => {
        U._api._DrawingWand_FillColor(this._instance, e31, t3);
      });
    });
  }
  fillOpacity(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_FillOpacity(this._instance, e30, t3);
    });
  }
  fillRule(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_FillRule(this._instance, e30, t3);
    });
  }
  font(e30) {
    j.usePointer((t3) => {
      w(e30, (e31) => {
        U._api._DrawingWand_Font(this._instance, e31, t3);
      });
    });
  }
  fontPointSize(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_FontPointSize(this._instance, e30, t3);
    });
  }
  fontTypeMetrics(e30, t3) {
    return j.usePointer((n2) => w(e30, (e31) => {
      let r2 = U._api._DrawingWand_FontTypeMetrics(this._instance, e31, b(t3), n2);
      return De._create(r2);
    }));
  }
  gravity(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_Gravity(this._instance, e30, t3);
    });
  }
  line(e30, t3, n2, r2) {
    j.usePointer((i2) => {
      U._api._DrawingWand_Line(this._instance, e30, t3, n2, r2, i2);
    });
  }
  pathFinish() {
    j.usePointer((e30) => {
      U._api._DrawingWand_PathFinish(this._instance, e30);
    });
  }
  pathLineToAbs(e30, t3) {
    j.usePointer((n2) => {
      U._api._DrawingWand_PathLineToAbs(this._instance, e30, t3, n2);
    });
  }
  pathLineToRel(e30, t3) {
    j.usePointer((n2) => {
      U._api._DrawingWand_PathLineToRel(this._instance, e30, t3, n2);
    });
  }
  pathMoveToAbs(e30, t3) {
    j.usePointer((n2) => {
      U._api._DrawingWand_PathMoveToAbs(this._instance, e30, t3, n2);
    });
  }
  pathMoveToRel(e30, t3) {
    j.usePointer((n2) => {
      U._api._DrawingWand_PathMoveToRel(this._instance, e30, t3, n2);
    });
  }
  pathStart() {
    j.usePointer((e30) => {
      U._api._DrawingWand_PathStart(this._instance, e30);
    });
  }
  point(e30, t3) {
    j.usePointer((n2) => {
      U._api._DrawingWand_Point(this._instance, e30, t3, n2);
    });
  }
  rectangle(e30, t3, n2, r2) {
    j.usePointer((i2) => {
      U._api._DrawingWand_Rectangle(this._instance, e30, t3, n2, r2, i2);
    });
  }
  roundRectangle(e30, t3, n2, r2, i2, a2) {
    j.usePointer((o2) => {
      U._api._DrawingWand_RoundRectangle(this._instance, e30, t3, n2, r2, i2, a2, o2);
    });
  }
  strokeColor(e30) {
    j.usePointer((t3) => {
      e30._use((e31) => {
        U._api._DrawingWand_StrokeColor(this._instance, e31, t3);
      });
    });
  }
  strokeDashArray(e30) {
    j.usePointer((t3) => {
      be(e30, (n2) => {
        U._api._DrawingWand_StrokeDashArray(this._instance, n2, E(e30.length), t3);
      });
    });
  }
  strokeDashOffset(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_StrokeDashOffset(this._instance, e30, t3);
    });
  }
  strokeWidth(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_StrokeWidth(this._instance, e30, t3);
    });
  }
  text(e30, t3, n2) {
    j.usePointer((r2) => {
      w(n2, (n3) => {
        U._api._DrawingWand_Text(this._instance, e30, t3, n3, r2);
      });
    });
  }
  textAlignment(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_TextAlignment(this._instance, e30, t3);
    });
  }
  textAntialias(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_TextAntialias(this._instance, b(e30), t3);
    });
  }
  textDecoration(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_TextDecoration(this._instance, e30, t3);
    });
  }
  textInterlineSpacing(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_TextInterlineSpacing(this._instance, e30, t3);
    });
  }
  textInterwordspacing(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_TextInterwordSpacing(this._instance, e30, t3);
    });
  }
  textKerning(e30) {
    j.usePointer((t3) => {
      U._api._DrawingWand_TextKerning(this._instance, e30, t3);
    });
  }
  textUnderColor(e30) {
    j.usePointer((t3) => {
      e30._use((e31) => {
        U._api._DrawingWand_TextUnderColor(this._instance, e31, t3);
      });
    });
  }
  static _use(t3, n2) {
    let r2 = new e15(t3);
    return A._disposeAfterExecution(r2, n2);
  }
};
var M = {
  Undefined: 0,
  Forget: 0,
  Northwest: 1,
  North: 2,
  Northeast: 3,
  West: 4,
  Center: 5,
  East: 6,
  Southwest: 7,
  South: 8,
  Southeast: 9
};
function* ke(e30) {
  for (let t3 of e30) switch (t3) {
    case M.North:
      yield "north";
      break;
    case M.Northeast:
      yield "north", yield "east";
      break;
    case M.Northwest:
      yield "north", yield "west";
      break;
    case M.East:
      yield "east";
      break;
    case M.West:
      yield "west";
      break;
    case M.South:
      yield "south";
      break;
    case M.Southeast:
      yield "south", yield "east";
      break;
    case M.Southwest:
      yield "south", yield "west";
  }
}
function Ae(e30) {
  switch (e30) {
    case M.North:
      return "north";
    case M.Northeast:
      return "northeast";
    case M.Northwest:
      return "northwest";
    case M.East:
      return "east";
    case M.West:
      return "west";
    case M.South:
      return "south";
    case M.Southeast:
      return "southeast";
    case M.Southwest:
      return "southwest";
    case M.Center:
      return "center";
    default:
      return;
  }
}
var je = class e16 {
  constructor(e30, t3, n2) {
    __publicField(this, "meanErrorPerPixel");
    __publicField(this, "normalizedMaximumError");
    __publicField(this, "normalizedMeanError");
    this.meanErrorPerPixel = e30, this.normalizedMeanError = t3, this.normalizedMaximumError = n2;
  }
  static _create(t3) {
    let n2 = U._api._MagickImage_MeanErrorPerPixel_Get(t3._instance), r2 = U._api._MagickImage_NormalizedMeanError_Get(t3._instance), i2 = U._api._MagickImage_NormalizedMaximumError_Get(t3._instance);
    return new e16(n2, r2, i2);
  }
};
var N = {
  Unknown: "UNKNOWN",
  ThreeFr: "3FR",
  ThreeG2: "3G2",
  ThreeGp: "3GP",
  A: "A",
  Aai: "AAI",
  Ai: "AI",
  APng: "APNG",
  Art: "ART",
  Arw: "ARW",
  Ashlar: "ASHLAR",
  Ase: "ASE",
  Aseprite: "ASEPRITE",
  Avci: "AVCI",
  Avi: "AVI",
  Avif: "AVIF",
  Avs: "AVS",
  B: "B",
  Bayer: "BAYER",
  Bayera: "BAYERA",
  Bgr: "BGR",
  Bgra: "BGRA",
  Bgro: "BGRO",
  Bmp: "BMP",
  Bmp2: "BMP2",
  Bmp3: "BMP3",
  Brf: "BRF",
  C: "C",
  C2pa: "C2PA",
  Cal: "CAL",
  Cals: "CALS",
  Canvas: "CANVAS",
  Caption: "CAPTION",
  Cin: "CIN",
  Cip: "CIP",
  Clip: "CLIP",
  Cmyk: "CMYK",
  Cmyka: "CMYKA",
  Cr2: "CR2",
  Cr3: "CR3",
  Crw: "CRW",
  Cube: "CUBE",
  Cur: "CUR",
  Cut: "CUT",
  Data: "DATA",
  Dcm: "DCM",
  Dcr: "DCR",
  Dcraw: "DCRAW",
  Dcx: "DCX",
  Dds: "DDS",
  Dfont: "DFONT",
  Dng: "DNG",
  Dpx: "DPX",
  Dxt1: "DXT1",
  Dxt5: "DXT5",
  Epdf: "EPDF",
  Epi: "EPI",
  Eps: "EPS",
  Eps2: "EPS2",
  Eps3: "EPS3",
  Epsf: "EPSF",
  Epsi: "EPSI",
  Ept: "EPT",
  Ept2: "EPT2",
  Ept3: "EPT3",
  Erf: "ERF",
  Exr: "EXR",
  Farbfeld: "FARBFELD",
  Fax: "FAX",
  Ff: "FF",
  Fff: "FFF",
  File: "FILE",
  Fits: "FITS",
  Fl32: "FL32",
  Flv: "FLV",
  Fractal: "FRACTAL",
  Ftp: "FTP",
  Fts: "FTS",
  Ftxt: "FTXT",
  G: "G",
  G3: "G3",
  G4: "G4",
  Gif: "GIF",
  Gif87: "GIF87",
  Gradient: "GRADIENT",
  Gray: "GRAY",
  Graya: "GRAYA",
  Group4: "GROUP4",
  Hald: "HALD",
  Hdr: "HDR",
  Heic: "HEIC",
  Heif: "HEIF",
  Histogram: "HISTOGRAM",
  Hrz: "HRZ",
  Htm: "HTM",
  Html: "HTML",
  Http: "HTTP",
  Https: "HTTPS",
  Icb: "ICB",
  Ico: "ICO",
  Icon: "ICON",
  Icn: "ICN",
  Iiq: "IIQ",
  Info: "INFO",
  Inline: "INLINE",
  Ipl: "IPL",
  Isobrl: "ISOBRL",
  Isobrl6: "ISOBRL6",
  J2c: "J2C",
  J2k: "J2K",
  Jng: "JNG",
  Jnx: "JNX",
  Jp2: "JP2",
  Jpc: "JPC",
  Jpe: "JPE",
  Jpeg: "JPEG",
  Jpg: "JPG",
  Jpm: "JPM",
  Jps: "JPS",
  Jpt: "JPT",
  Json: "JSON",
  Jxl: "JXL",
  K: "K",
  K25: "K25",
  Kdc: "KDC",
  Kernel: "KERNEL",
  Label: "LABEL",
  M: "M",
  M2v: "M2V",
  M4v: "M4V",
  Mac: "MAC",
  Map: "MAP",
  Mask: "MASK",
  Mat: "MAT",
  Matte: "MATTE",
  Mdc: "MDC",
  Mef: "MEF",
  Miff: "MIFF",
  Mkv: "MKV",
  Mng: "MNG",
  Mono: "MONO",
  Mov: "MOV",
  Mos: "MOS",
  Mp4: "MP4",
  Mpc: "MPC",
  Mpeg: "MPEG",
  Mpg: "MPG",
  Mpo: "MPO",
  Mrw: "MRW",
  Msl: "MSL",
  Msvg: "MSVG",
  Mtv: "MTV",
  Mvg: "MVG",
  Nef: "NEF",
  Nrw: "NRW",
  Null: "NULL",
  O: "O",
  Ora: "ORA",
  Orf: "ORF",
  Otb: "OTB",
  Otf: "OTF",
  Pal: "PAL",
  Palm: "PALM",
  Pam: "PAM",
  Pango: "PANGO",
  Pattern: "PATTERN",
  Pbm: "PBM",
  Pcd: "PCD",
  Pcds: "PCDS",
  Pcl: "PCL",
  Pct: "PCT",
  Pcx: "PCX",
  Pdb: "PDB",
  Pdf: "PDF",
  Pdfa: "PDFA",
  Pef: "PEF",
  Pes: "PES",
  Pfa: "PFA",
  Pfb: "PFB",
  Pfm: "PFM",
  Pgm: "PGM",
  Pgx: "PGX",
  Phm: "PHM",
  Picon: "PICON",
  Pict: "PICT",
  Pix: "PIX",
  Pjpeg: "PJPEG",
  Plasma: "PLASMA",
  Png: "PNG",
  Png00: "PNG00",
  Png24: "PNG24",
  Png32: "PNG32",
  Png48: "PNG48",
  Png64: "PNG64",
  Png8: "PNG8",
  Pnm: "PNM",
  Pocketmod: "POCKETMOD",
  Ppm: "PPM",
  Ps: "PS",
  Ps2: "PS2",
  Ps3: "PS3",
  Psb: "PSB",
  Psd: "PSD",
  Ptif: "PTIF",
  Pwp: "PWP",
  Qoi: "QOI",
  R: "R",
  RadialGradient: "RADIAL-GRADIENT",
  Raf: "RAF",
  Ras: "RAS",
  Raw: "RAW",
  Rgb: "RGB",
  Rgb565: "RGB565",
  Rgba: "RGBA",
  Rgbo: "RGBO",
  Rgf: "RGF",
  Rla: "RLA",
  Rle: "RLE",
  Rmf: "RMF",
  Rw2: "RW2",
  Rwl: "RWL",
  Scr: "SCR",
  Screenshot: "SCREENSHOT",
  Sct: "SCT",
  Sf3: "SF3",
  Sfw: "SFW",
  Sgi: "SGI",
  Shtml: "SHTML",
  Six: "SIX",
  Sixel: "SIXEL",
  SparseColor: "SPARSE-COLOR",
  Sr2: "SR2",
  Srf: "SRF",
  Srw: "SRW",
  Stegano: "STEGANO",
  Sti: "STI",
  StrImg: "STRIMG",
  Sun: "SUN",
  Svg: "SVG",
  Svgz: "SVGZ",
  Text: "TEXT",
  Tga: "TGA",
  Thumbnail: "THUMBNAIL",
  Tif: "TIF",
  Tiff: "TIFF",
  Tiff64: "TIFF64",
  Tile: "TILE",
  Tim: "TIM",
  Tm2: "TM2",
  Ttc: "TTC",
  Ttf: "TTF",
  Txt: "TXT",
  Ubrl: "UBRL",
  Ubrl6: "UBRL6",
  Uil: "UIL",
  Uyvy: "UYVY",
  Vda: "VDA",
  Vicar: "VICAR",
  Vid: "VID",
  Viff: "VIFF",
  Vips: "VIPS",
  Vst: "VST",
  WebM: "WEBM",
  WebP: "WEBP",
  Wbmp: "WBMP",
  Wbinfo: "WBINFO",
  Wmv: "WMV",
  Wpg: "WPG",
  X3f: "X3F",
  Xbm: "XBM",
  Xc: "XC",
  Xcf: "XCF",
  Xpm: "XPM",
  Xps: "XPS",
  Xv: "XV",
  Y: "Y",
  Yaml: "YAML",
  Ycbcr: "YCBCR",
  Ycbcra: "YCBCRA",
  Yuv: "YUV"
};
var Me = {
  Undefined: 0,
  Coalesce: 1,
  CompareAny: 2,
  CompareClear: 3,
  CompareOverlay: 4,
  Dispose: 5,
  Optimize: 6,
  OptimizeImage: 7,
  OptimizePlus: 8,
  OptimizeTrans: 9,
  RemoveDups: 10,
  RemoveZero: 11,
  Composite: 12,
  Merge: 13,
  Flatten: 14,
  Mosaic: 15,
  Trimbounds: 16
};
var Ne = class extends Ee {
  constructor(e30) {
    let t3 = U._api._DrawingSettings_Create(), n2 = U._api._DrawingSettings_Dispose;
    super(t3, n2);
    let r2 = e30.affine;
    r2 !== void 0 && U._api._DrawingSettings_SetAffine(this._instance, r2.scaleX, r2.scaleY, r2.shearX, r2.shearY, r2.translateX, r2.translateY), e30.borderColor !== void 0 && e30.borderColor._use((e31) => {
      U._api._DrawingSettings_BorderColor_Set(this._instance, e31);
    }), e30.fillColor !== void 0 && e30.fillColor._use((e31) => {
      U._api._DrawingSettings_FillColor_Set(this._instance, e31);
    }), e30.fillRule !== void 0 && U._api._DrawingSettings_FillRule_Set(this._instance, e30.fillRule), e30.font !== void 0 && w(ot._getFontFileName(e30.font), (e31) => {
      U._api._DrawingSettings_Font_Set(this._instance, e31);
    }), e30.fontPointsize !== void 0 && U._api._DrawingSettings_FontPointsize_Set(this._instance, e30.fontPointsize), e30.strokeColor !== void 0 && e30.strokeColor._use((e31) => {
      U._api._DrawingSettings_StrokeColor_Set(this._instance, e31);
    });
    let i2 = e30.strokeDashArray;
    i2 !== void 0 && be(i2, (e31) => {
      U._api._DrawingSettings_SetStrokeDashArray(this._instance, e31, E(i2.length));
    }), e30.strokeDashOffset !== void 0 && U._api._DrawingSettings_StrokeDashOffset_Set(this._instance, e30.strokeDashOffset), e30.strokeWidth !== void 0 && U._api._DrawingSettings_StrokeWidth_Set(this._instance, e30.strokeWidth), e30.textAntiAlias !== void 0 && U._api._DrawingSettings_TextAntiAlias_Set(this._instance, b(e30.textAntiAlias)), e30.textGravity !== void 0 && U._api._DrawingSettings_TextGravity_Set(this._instance, e30.textGravity), e30.textKerning !== void 0 && U._api._DrawingSettings_TextKerning_Set(this._instance, e30.textKerning), e30.textUnderColor !== void 0 && e30.textUnderColor._use((e31) => {
      U._api._DrawingSettings_TextUnderColor_Set(this._instance, e31);
    });
  }
  setFillColor(e30) {
    e30 === void 0 ? U._api._DrawingSettings_FillColor_Set(this._instance, U._api._NullPointer) : e30._use((e31) => {
      U._api._DrawingSettings_FillColor_Set(this._instance, e31);
    });
  }
  setFillPattern(e30) {
    j.usePointer((t3) => {
      e30 === void 0 ? U._api._DrawingSettings_SetFillPattern(this._instance, U._api._NullPointer, t3) : U._api._DrawingSettings_SetFillPattern(this._instance, e30._instance, t3);
    });
  }
};
var Pe = class {
  constructor() {
    __publicField(this, "affine");
    __publicField(this, "borderColor");
    __publicField(this, "backgroundColor");
    __publicField(this, "fillColor");
    __publicField(this, "fillRule");
    __publicField(this, "font");
    __publicField(this, "fontPointsize");
    __publicField(this, "strokeColor");
    __publicField(this, "strokeDashArray");
    __publicField(this, "strokeDashOffset");
    __publicField(this, "strokeWidth");
    __publicField(this, "textAntiAlias");
    __publicField(this, "textGravity");
    __publicField(this, "textKerning");
    __publicField(this, "textUnderColor");
  }
  _use(e30) {
    let t3 = new Ne(this);
    return A._disposeAfterExecution(t3, e30);
  }
};
var P = {
  Undefined: 0,
  EvenOdd: 1,
  NonZero: 2
};
var F = class extends Ee {
  constructor(e30) {
    let t3 = U._api._MagickSettings_Create(), n2 = U._api._MagickSettings_Dispose;
    super(t3, n2), e30._colorFuzz !== void 0 && U._api._MagickSettings_SetColorFuzz(this._instance, e30._colorFuzz), e30._fileName !== void 0 && w(e30._fileName, (e31) => {
      U._api._MagickSettings_SetFileName(this._instance, e31);
    }), e30._ping && U._api._MagickSettings_SetPing(this._instance, 1), e30._quality !== void 0 && U._api._MagickSettings_SetQuality(this._instance, E(e30._quality)), e30.antiAlias !== void 0 && U._api._MagickSettings_AntiAlias_Set(this._instance, b(e30.antiAlias)), e30.backgroundColor !== void 0 && e30.backgroundColor._use((e31) => {
      U._api._MagickSettings_BackgroundColor_Set(this._instance, e31);
    }), e30.colorSpace !== void 0 && U._api._MagickSettings_ColorSpace_Set(this._instance, e30.colorSpace), e30.colorType !== void 0 && U._api._MagickSettings_ColorType_Set(this._instance, e30.colorType), e30.compression !== void 0 && U._api._MagickSettings_Compression_Set(this._instance, e30.compression), e30.debug !== void 0 && U._api._MagickSettings_Debug_Set(this._instance, b(e30.debug)), e30.density !== void 0 && w(e30.density.toString(), (e31) => {
      U._api._MagickSettings_Density_Set(this._instance, e31);
    }), e30.depth !== void 0 && U._api._MagickSettings_Depth_Set(this._instance, E(e30.depth)), e30.endian !== void 0 && U._api._MagickSettings_Endian_Set(this._instance, e30.endian), e30.fillColor !== void 0 && this.setOption("fill", e30.fillColor.toString()), e30.font !== void 0 && w(ot._getFontFileName(e30.font), (e31) => {
      U._api._MagickSettings_SetFont(this._instance, e31);
    }), e30.fontPointsize !== void 0 && U._api._MagickSettings_FontPointsize_Set(this._instance, e30.fontPointsize), e30.format !== void 0 && w(e30.format, (e31) => {
      U._api._MagickSettings_Format_Set(this._instance, e31);
    }), e30.interlace !== void 0 && U._api._MagickSettings_Interlace_Set(this._instance, e30.interlace), e30.page !== void 0 && w(e30.page.toString(), (e31) => {
      U._api._MagickSettings_SetPage(this._instance, e31);
    }), e30.strokeColor !== void 0 && this.setOption("stroke", e30.strokeColor.toString()), e30.strokeWidth !== void 0 && this.setOption("strokeWidth", e30.strokeWidth.toString()), e30.textInterlineSpacing !== void 0 && this.setOption("interline-spacing", e30.textInterlineSpacing.toString()), e30.verbose !== void 0 && U._api._MagickSettings_Verbose_Set(this._instance, b(e30.verbose));
    for (let t4 in e30._options) this.setOption(t4, e30._options[t4]);
  }
  setOption(e30, t3) {
    w(e30, (e31) => {
      w(t3, (t4) => {
        U._api._MagickSettings_SetOption(this._instance, e31, t4);
      });
    });
  }
};
var Fe = class e17 {
  constructor() {
    __publicField(this, "_colorFuzz");
    __publicField(this, "_drawing", new Pe());
    __publicField(this, "_fileName");
    __publicField(this, "_onArtifact");
    __publicField(this, "_options", {});
    __publicField(this, "_ping", false);
    __publicField(this, "_quality");
    __publicField(this, "antiAlias");
    __publicField(this, "backgroundColor");
    __publicField(this, "colorSpace");
    __publicField(this, "colorType");
    __publicField(this, "compression");
    __publicField(this, "debug");
    __publicField(this, "density");
    __publicField(this, "depth");
    __publicField(this, "endian");
    __publicField(this, "format");
    __publicField(this, "interlace");
    __publicField(this, "page");
    __publicField(this, "textInterlineSpacing");
    __publicField(this, "verbose");
  }
  get affine() {
    return this._drawing.affine;
  }
  set affine(e30) {
    this._drawing.affine = e30;
  }
  get borderColor() {
    return this._drawing.borderColor;
  }
  set borderColor(e30) {
    this._drawing.borderColor = e30;
  }
  get fillColor() {
    return this._drawing.fillColor;
  }
  set fillColor(e30) {
    this.setDefineAndArtifact("fill", e30?.toString()), this._drawing.fillColor = e30;
  }
  get fillRule() {
    return this._drawing.fillRule ?? P.Undefined;
  }
  set fillRule(e30) {
    this._drawing.fillRule = e30;
  }
  get font() {
    return this._drawing.font;
  }
  set font(e30) {
    this._drawing.font = e30;
  }
  get fontPointsize() {
    return this._drawing.fontPointsize;
  }
  set fontPointsize(e30) {
    this._drawing.fontPointsize = e30;
  }
  get strokeColor() {
    return this._drawing.strokeColor;
  }
  set strokeColor(e30) {
    this._drawing.strokeColor = e30;
  }
  get strokeDashArray() {
    return this._drawing.strokeDashArray;
  }
  set strokeDashArray(e30) {
    this._drawing.strokeDashArray = e30;
  }
  get strokeDashOffset() {
    return this._drawing.strokeDashOffset;
  }
  set strokeDashOffset(e30) {
    this._drawing.strokeDashOffset = e30;
  }
  get strokeWidth() {
    return this._drawing.strokeWidth;
  }
  set strokeWidth(e30) {
    this.setDefineAndArtifact("stroke", e30?.toString()), this._drawing.strokeWidth = e30;
  }
  get textAntiAlias() {
    return this._drawing.textAntiAlias;
  }
  set textAntiAlias(e30) {
    this._drawing.textAntiAlias = e30;
  }
  get textKerning() {
    return this._drawing.textKerning;
  }
  set textKerning(e30) {
    this.setDefineAndArtifact("kerning", e30?.toString()), this._drawing.textKerning = e30;
  }
  get textGravity() {
    return this._drawing.textGravity;
  }
  set textGravity(e30) {
    this.setDefineAndArtifact("gravity", Ae(e30)), this._drawing.textGravity = e30;
  }
  get textUnderColor() {
    return this._drawing.textUnderColor;
  }
  set textUnderColor(e30) {
    this._drawing.textUnderColor = e30;
  }
  getDefine(e30, t3) {
    return t3 === void 0 ? this._options[e30] ?? null : this._options[`${e30}:${t3}`] ?? null;
  }
  removeDefine(e30, t3) {
    if (t3 === void 0) delete this._options[e30];
    else {
      let n2 = this.parseDefine(e30, t3);
      delete this._options[n2];
    }
  }
  setDefine(e30, t3, n2) {
    if (n2 === void 0) this._options[e30] = t3;
    else {
      let r2 = this.parseDefine(e30, t3);
      typeof n2 == "string" ? this._options[r2] = n2 : typeof n2 == "number" ? this._options[r2] = n2.toString() : this._options[r2] = n2 ? "true" : "false";
    }
  }
  setDefines(e30) {
    e30.getDefines().forEach((e31) => {
      e31 !== void 0 && this.setDefine(e31.format, e31.name, e31.value);
    });
  }
  _clone() {
    let t3 = new e17();
    return Object.assign(t3, this), t3;
  }
  _use(e30) {
    let t3 = new F(this);
    return A._disposeAfterExecution(t3, e30);
  }
  parseDefine(e30, t3) {
    return e30 === N.Unknown ? t3 : `${e30}:${t3}`;
  }
  setDefineAndArtifact(e30, t3) {
    t3 === void 0 ? this.removeDefine(e30) : this.setDefine(e30, t3), this._onArtifact !== void 0 && this._onArtifact(e30, t3);
  }
};
var Ie = class extends Fe {
  constructor(e30) {
    super();
    __publicField(this, "extractArea");
    __publicField(this, "frameIndex");
    __publicField(this, "frameCount");
    __publicField(this, "height");
    __publicField(this, "width");
    Object.assign(this, e30);
  }
  get syncImageWithExifProfile() {
    let e30 = this.getDefine("exif:sync-image");
    return e30 === null || e30.toLowerCase() === "true";
  }
  set syncImageWithExifProfile(e30) {
    this.setDefine("exif:sync-image", e30.toString());
  }
  get syncImageWithTiffProperties() {
    let e30 = this.getDefine("tiff:sync-image");
    return e30 === null || e30.toLowerCase() === "true";
  }
  set syncImageWithTiffProperties(e30) {
    this.setDefine("tiff:sync-image", e30.toString());
  }
  _use(e30) {
    let t3 = new F(this), n2 = this.getSize();
    if (n2 !== "" && w(n2, (e31) => {
      U._api._MagickSettings_SetSize(t3._instance, e31);
    }), this.frameIndex !== void 0 || this.frameCount !== void 0) {
      let e31 = E(this.frameIndex ?? 0), n3 = E(this.frameCount ?? 1);
      U._api._MagickSettings_SetScene(t3._instance, e31), U._api._MagickSettings_SetNumberScenes(t3._instance, n3), w((this.frameCount === void 0 ? e31.toString() : `${e31}-${Number(e31) + Number(n3)}`).toString(), (e32) => {
        U._api._MagickSettings_SetScenes(t3._instance, e32);
      });
    }
    return this.extractArea !== void 0 && w(this.extractArea.toString(), (e31) => {
      U._api._MagickSettings_Extract_Set(t3._instance, e31);
    }), A._disposeAfterExecution(t3, e30);
  }
  getSize() {
    return this.width !== void 0 && this.height !== void 0 ? `${this.width}x${this.height}` : this.width === void 0 ? this.height === void 0 ? "" : `x${this.height}` : `${this.width}x`;
  }
};
var Le = {
  Undefined: 0,
  No: 1,
  Riemersma: 2,
  FloydSteinberg: 3
};
var I = class extends Ee {
  constructor(e30) {
    let t3 = U._api._QuantizeSettings_Create(), n2 = U._api._QuantizeSettings_Dispose;
    super(t3, n2), U._api._QuantizeSettings_SetColors(this._instance, E(e30.colors)), U._api._QuantizeSettings_SetColorSpace(this._instance, e30.colorSpace), U._api._QuantizeSettings_SetDitherMethod(this._instance, e30.ditherMethod ?? Le.No), U._api._QuantizeSettings_SetMeasureErrors(this._instance, b(e30.measureErrors)), U._api._QuantizeSettings_SetTreeDepth(this._instance, E(e30.treeDepth));
  }
};
var Re = class {
  constructor() {
    __publicField(this, "colors");
    __publicField(this, "colorSpace");
    __publicField(this, "ditherMethod");
    __publicField(this, "measureErrors");
    __publicField(this, "treeDepth");
    this.colors = 256, this.colorSpace = _.Undefined, this.ditherMethod = Le.Riemersma, this.measureErrors = false, this.treeDepth = 0;
  }
  _use(e30) {
    let t3 = new I(this);
    return A._disposeAfterExecution(t3, e30);
  }
};
var ze = class e18 {
  constructor(e30) {
    __publicField(this, "_image");
    __publicField(this, "_names", []);
    this._image = e30;
  }
  setArtifact(e30, t3) {
    this._names.push(e30), this._image.setArtifact(e30, t3);
  }
  static use(t3, n2) {
    let r2 = new e18(t3);
    try {
      return n2(r2);
    } finally {
      r2.dispose();
    }
  }
  dispose() {
    for (let e30 of this._names) this._image.removeArtifact(e30);
  }
};
var Be = class e19 extends Array {
  constructor() {
    super();
  }
  static create(t3) {
    let n2 = e19.createObject();
    return t3 !== void 0 && n2.read(t3), n2;
  }
  dispose() {
    let e30 = this.pop();
    for (; e30 !== void 0; ) e30.dispose(), e30 = this.pop();
  }
  appendHorizontally(e30) {
    return this.createImage((e31, t3) => U._api._MagickImageCollection_Append(e31, 0, t3.ptr), e30);
  }
  appendVertically(e30) {
    return this.createImage((e31, t3) => U._api._MagickImageCollection_Append(e31, 1, t3.ptr), e30);
  }
  clone(t3) {
    return e19.use((e30) => {
      for (let t4 = 0; t4 < this.length; t4++) e30.push(z._clone(this[t4]));
      return t3(e30);
    });
  }
  coalesce() {
    this.replaceImages((e30, t3) => U._api._MagickImageCollection_Coalesce(e30, t3.ptr));
  }
  combine(e30, t3) {
    let n2 = t3, r2 = _.sRGB;
    return typeof e30 == "number" ? r2 = e30 : n2 = e30, this.createImage((e31, t4) => U._api._MagickImageCollection_Combine(e31, r2, t4.ptr), n2);
  }
  complex(e30, t3) {
    return ze.use(this[0], (n2) => (e30._setArtifacts(n2), this.createImage((t4, n3) => U._api._MagickImageCollection_Complex(t4, e30.complexOperator, n3.ptr), t3)));
  }
  deconstruct() {
    this.replaceImages((e30, t3) => U._api._MagickImageCollection_Deconstruct(e30, t3.ptr));
  }
  evaluate(e30, t3) {
    return this.createImage((t4, n2) => U._api._MagickImageCollection_Evaluate(t4, E(e30), n2.ptr), t3);
  }
  flatten(e30) {
    return this.mergeImages(Me.Flatten, e30);
  }
  fx(e30, t3, n2) {
    this.throwIfEmpty();
    let r2 = g.All, i2 = n2;
    return typeof t3 == "number" ? r2 = t3 : i2 = t3, w(e30, (e31) => this.createImage((t4, n3) => U._api._MagickImageCollection_Fx(t4, e31, E(r2), n3.ptr), i2));
  }
  merge(e30) {
    return this.mergeImages(Me.Merge, e30);
  }
  montage(t3, n2) {
    return this.throwIfEmpty(), this.attachImages((r2) => {
      let i2 = t3._use((e30) => j.use((t4) => {
        let n3 = U._api._MagickImageCollection_Montage(r2, e30._instance, t4.ptr);
        return this.checkResult(n3, t4);
      }));
      return e19._createFromImages(i2, this.getSettings(), (e30) => {
        let r3 = t3.transparentColor;
        return r3 !== void 0 && e30.forEach((e31) => {
          e31.transparent(r3);
        }), e30.merge(n2);
      });
    });
  }
  morph(e30) {
    if (this.length < 2) throw new y("operation requires at least two images");
    this.replaceImages((t3, n2) => U._api._MagickImageCollection_Morph(t3, E(e30), n2.ptr));
  }
  mosaic(e30) {
    return this.mergeImages(Me.Mosaic, e30);
  }
  optimize() {
    this.replaceImages((e30, t3) => U._api._MagickImageCollection_Optimize(e30, t3.ptr));
  }
  optimizePlus() {
    this.replaceImages((e30, t3) => U._api._MagickImageCollection_OptimizePlus(e30, t3.ptr));
  }
  optimizeTransparency() {
    this.throwIfEmpty(), this.attachImages((e30) => {
      j.usePointer((t3) => {
        U._api._MagickImageCollection_OptimizeTransparency(e30, t3);
      });
    });
  }
  ping(e30, t3) {
    this.readOrPing(true, e30, t3);
  }
  polynomial(e30, t3) {
    return this.createImage((t4, n2) => be(e30, (r2) => U._api._MagickImageCollection_Polynomial(t4, r2, E(e30.length), n2.ptr)), t3);
  }
  quantize(e30) {
    this.throwIfEmpty();
    let t3 = e30 === void 0 ? new Re() : e30;
    return this.attachImages((e31) => {
      t3._use((t4) => {
        j.usePointer((n2) => {
          U._api._MagickImageCollection_Quantize(e31, t4._instance, n2);
        });
      });
    }), t3.measureErrors ? je._create(this[0]) : null;
  }
  read(e30, t3) {
    this.readOrPing(false, e30, t3);
  }
  remap(e30, t3) {
    this.throwIfEmpty();
    let n2 = t3 === void 0 ? new Re() : t3;
    this.attachImages((t4) => {
      n2._use((n3) => {
        j.use((r2) => {
          U._api._MagickImageCollection_Remap(t4, n3._instance, e30._instance, r2.ptr);
        });
      });
    });
  }
  resetPage() {
    this.forEach((e30) => {
      e30.resetPage();
    });
  }
  smushHorizontal(e30, t3) {
    return this.smush(e30, false, t3);
  }
  smushVertical(e30, t3) {
    return this.smush(e30, true, t3);
  }
  trimBounds() {
    this.mergeImages(Me.Trimbounds, () => {
    });
  }
  static use(t3) {
    let n2 = e19.create();
    return A._disposeAfterExecution(n2, t3);
  }
  write(e30, t3) {
    this.throwIfEmpty();
    let n2 = U._api._NullPointer, r2 = 0, i2 = this[0], a2 = this.getSettings();
    t3 === void 0 ? (t3 = e30, a2.format = i2.format) : a2.format = e30, j.use((e31) => {
      Te.use((t4) => {
        a2._use((i3) => {
          this.attachImages((a3) => {
            n2 = U._api._MagickImage_WriteBlob(a3, i3._instance, t4.ptr, e31.ptr), r2 = Number(t4.value);
          });
        });
      });
    });
    let o2 = new ve(n2, r2, t3);
    return A._disposeAfterExecution(o2, o2.func);
  }
  static _createFromImages(t3, n2, r2) {
    let i2 = e19.createObject();
    return i2.addImages(t3, n2._clone()), r2(i2);
  }
  addImages(e30, t3) {
    t3.format = N.Unknown;
    let n2 = e30;
    for (; n2 !== U._api._NullPointer; ) {
      let e31 = U._api._MagickImage_GetNext(n2);
      U._api._MagickImage_SetNext(n2, U._api._NullPointer), this.push(z._createFromImage(n2, t3)), n2 = e31;
    }
  }
  attachImages(e30) {
    try {
      for (let e31 = 0; e31 < this.length - 1; e31++) U._api._MagickImage_SetNext(this[e31]._instance, this[e31 + 1]._instance);
      return e30(this[0]._instance);
    } finally {
      for (let e31 = 0; e31 < this.length - 1; e31++) U._api._MagickImage_SetNext(this[e31]._instance, U._api._NullPointer);
    }
  }
  checkResult(e30, t3) {
    return t3.check(() => e30, () => (U._api._MagickImageCollection_Dispose(e30), U._api._NullPointer));
  }
  static createObject() {
    return Object.create(e19.prototype);
  }
  createImage(e30, t3) {
    this.throwIfEmpty();
    let n2 = this.attachImages((t4) => j.use((n3) => {
      let r2 = e30(t4, n3);
      return this.checkResult(r2, n3);
    }));
    return z._createFromImage(n2, this.getSettings())._use(t3);
  }
  getSettings() {
    return this[0]._getSettings()._clone();
  }
  mergeImages(e30, t3) {
    return this.createImage((t4, n2) => U._api._MagickImageCollection_Merge(t4, E(e30), n2.ptr), t3);
  }
  readOrPing(e30, t3, n2) {
    this.dispose(), j.use((r2) => {
      let i2 = n2 === void 0 ? new Ie() : new Ie(n2);
      i2._ping = e30, typeof t3 == "string" ? (i2._fileName = t3, i2._use((e31) => {
        let t4 = U._api._MagickImageCollection_ReadFile(e31._instance, r2.ptr);
        this.addImages(t4, i2);
      })) : i2._use((e31) => {
        let n3 = t3.byteLength, a2 = 0;
        try {
          a2 = U._api._malloc(n3), U._api.HEAPU8.set(t3, a2);
          let o2 = E(a2), s2 = U._api._MagickImageCollection_ReadBlob(e31._instance, o2, U._api._NullPointer, E(n3), r2.ptr);
          this.addImages(s2, i2);
        } finally {
          a2 !== 0 && U._api._free(a2);
        }
      });
    });
  }
  replaceImages(e30) {
    this.throwIfEmpty();
    let t3 = this.attachImages((t4) => j.use((n3) => {
      let r2 = e30(t4, n3);
      return this.checkResult(r2, n3);
    })), n2 = this.getSettings()._clone();
    this.dispose(), this.addImages(t3, n2);
  }
  smush(e30, t3, n2) {
    return this.createImage((n3, r2) => U._api._MagickImageCollection_Smush(n3, E(e30), b(t3), r2.ptr), n2);
  }
  throwIfEmpty() {
    if (this.length === 0) throw new y("operation requires at least one image");
  }
};
var L = class e20 {
  constructor(e30) {
    __publicField(this, "_value");
    this._value = e30;
  }
  static _fromQuantum(t3) {
    return new e20(t3 / de.max * 100);
  }
  multiply(e30) {
    return e30 * this._value / 100;
  }
  toDouble() {
    return this._value;
  }
  toString() {
    return `${parseFloat(this._value.toFixed(2))}%`;
  }
  _toQuantum() {
    return de.max * (this._value / 100);
  }
};
var Ve = class {
  static use(e30, t3, n2) {
    let r2 = U._api._MagickRectangle_Create();
    try {
      U._api._MagickRectangle_X_Set(r2, E(t3.x)), U._api._MagickRectangle_Y_Set(r2, E(t3.y));
      let i2 = t3.width, a2 = t3.height;
      return t3.isPercentage && (i2 = new L(t3.width).multiply(e30.width), a2 = new L(t3.height).multiply(e30.height)), U._api._MagickRectangle_Width_Set(r2, E(i2)), U._api._MagickRectangle_Height_Set(r2, E(a2)), n2(r2);
    } finally {
      U._api._MagickRectangle_Dispose(r2);
    }
  }
};
var He = class {
  static _use(e30, t3, n2) {
    let r2 = U._api._NullPointer;
    try {
      return r2 = U._api._OffsetInfo_Create(), U._api._PrimaryInfo_X_Set(r2, e30), U._api._PrimaryInfo_Y_Set(r2, t3), n2(r2);
    } finally {
      U._api._free(Number(r2));
    }
  }
};
var Ue = class {
  constructor() {
    __publicField(this, "_values");
    this._values = Array(7).fill(0);
  }
  get(e30) {
    return this._values[e30];
  }
  set(e30, t3) {
    this._values[e30] = t3;
  }
};
var We = class e21 {
  constructor(e30, t3, n2) {
    __publicField(this, "_huPhashes", /* @__PURE__ */ new Map());
    __publicField(this, "_hash", "");
    __publicField(this, "channel");
    if (this.channel = e30, typeof n2 == "string") this.parseHash(t3, n2);
    else for (let e31 = 0; e31 < t3.length; e31++) {
      let r2 = new Ue();
      for (let t4 = 0; t4 < 7; t4++) {
        let i2 = U._api._ChannelPerceptualHash_GetHuPhash(n2, E(e31), E(t4));
        r2.set(t4, i2);
      }
      this._huPhashes.set(t3[e31], r2);
    }
  }
  huPhash(e30, t3) {
    if (t3 < 0 || t3 > 6) throw new y("Invalid index specified");
    let n2 = this._huPhashes.get(e30);
    if (n2 === void 0) throw new y("Invalid color space specified");
    return n2.get(t3);
  }
  sumSquaredDistance(e30) {
    let t3 = 0;
    return this._huPhashes.forEach((n2, r2) => {
      for (let i2 = 0; i2 < 7; i2++) {
        let a2 = n2.get(i2), o2 = e30.huPhash(r2, i2);
        t3 += (a2 - o2) * (a2 - o2);
      }
    }), t3;
  }
  toString() {
    return this._hash == "" && this.setHash(), this._hash;
  }
  parseHash(t3, n2) {
    this._hash = n2;
    let r2 = 0;
    for (let i2 of t3) {
      let t4 = new Ue();
      for (let i3 = 0; i3 < 7; i3++, r2 += 5) {
        let a2 = Number.parseInt(n2.substring(r2, r2 + 5), 16);
        if (isNaN(a2)) throw new y("Invalid hash specified");
        let o2 = a2 / e21.powerOfTen(a2 >> 17);
        a2 & 65536 && (o2 = -o2), t4.set(i3, o2);
      }
      this._huPhashes.set(i2, t4);
    }
  }
  static powerOfTen(e30) {
    switch (e30) {
      case 2:
        return 100;
      case 3:
        return 1e3;
      case 4:
        return 1e4;
      case 5:
        return 1e5;
      case 6:
        return 1e6;
      default:
        return 10;
    }
  }
  setHash() {
    this._hash = "", this._huPhashes.forEach((e30) => {
      for (let t3 = 0; t3 < 7; t3++) {
        let n2 = e30.get(t3), r2 = 0;
        for (; r2 < 7 && Math.abs(n2 * 10) < 65356; ) n2 *= 10, r2++;
        r2 <<= 1, r2 < 0 && (r2 |= 1), r2 = (r2 << 16) + Math.floor(n2 < 0 ? -(n2 - 0.5) : n2 + 0.5), this._hash += r2.toString(16);
      }
    });
  }
};
var Ge = class e22 {
  constructor(t3, n2, r2) {
    __publicField(this, "_red");
    __publicField(this, "_green");
    __publicField(this, "_blue");
    if (typeof t3 == "string") {
      let r3 = n2 ?? e22._defaultColorspaces();
      e22._validateColorSpaces(r3);
      let i2 = 35 * r3.length;
      if (t3.length !== 3 * i2) throw new y("Invalid hash size");
      this._red = new We(h.Red, r3, t3.substring(0, i2)), this._blue = new We(h.Blue, r3, t3.substring(i2, i2 + i2)), this._green = new We(h.Green, r3, t3.substring(i2 + i2));
    } else this._red = t3, this._green = n2, this._blue = r2;
  }
  static _create(t3, n2, r2) {
    if (r2 === U._api._NullPointer) throw new y("The native operation failed to create an instance");
    let i2 = e22.createChannel(t3, n2, r2, h.Red), a2 = e22.createChannel(t3, n2, r2, h.Green), o2 = e22.createChannel(t3, n2, r2, h.Blue);
    return new e22(i2, a2, o2);
  }
  static _defaultColorspaces() {
    return [_.XyY, _.HSB];
  }
  static _validateColorSpaces(e30) {
    if (e30.length < 1 || e30.length > 6) throw new y("Invalid number of colorspaces, the minimum is 1 and the maximum is 6");
    if (new Set(e30).size !== e30.length) throw new y("Specifying the same colorspace more than once is not allowed");
  }
  getChannel(e30) {
    switch (e30) {
      case h.Red:
        return this._red;
      case h.Green:
        return this._green;
      case h.Blue:
        return this._blue;
      default:
        return null;
    }
  }
  sumSquaredDistance(e30) {
    let t3 = e30.getChannel(h.Red), n2 = e30.getChannel(h.Green), r2 = e30.getChannel(h.Blue);
    if (t3 === null || n2 === null || r2 === null) throw new y("The other perceptual hash should contain a red, green and blue channel.");
    return this._red.sumSquaredDistance(t3) + this._green.sumSquaredDistance(n2) + this._blue.sumSquaredDistance(r2);
  }
  toString() {
    return this._red.toString() + this._green.toString() + this._blue.toString();
  }
  static createChannel(e30, t3, n2, r2) {
    return new We(r2, t3, U._api._PerceptualHash_GetInstance(e30._instance, n2, E(r2)));
  }
};
var Ke = class e23 extends Ee {
  constructor(e30) {
    let t3 = j.usePointer((t4) => U._api._PixelCollection_Create(e30._instance, t4)), n2 = U._api._PixelCollection_Dispose;
    super(t3, n2);
    __publicField(this, "image");
    this.image = e30;
  }
  static _create(t3) {
    return new e23(t3);
  }
  static _use(t3, n2) {
    let r2 = new e23(t3);
    return A._disposeAfterExecution(r2, n2);
  }
  static _map(t3, n2, r2) {
    let i2 = new e23(t3);
    try {
      i2.use(0, 0, t3.width, t3.height, n2, (e30) => {
        r2(Number(e30));
      });
    } finally {
      i2.dispose();
    }
  }
  getArea(e30, t3, n2, r2) {
    return j.usePointer((i2) => {
      let a2 = Number(U._api._PixelCollection_GetArea(this._instance, E(e30), E(t3), E(n2), E(r2), i2)), o2 = Number(n2 * r2 * this.image.channelCount);
      return U._api.HEAPU8.subarray(a2, a2 + o2);
    });
  }
  getReadOnlyArea(e30, t3, n2, r2) {
    return j.usePointer((i2) => {
      let a2 = Number(U._api._PixelCollection_GetReadOnlyArea(this.image._instance, E(e30), E(t3), E(n2), E(r2), i2)), o2 = Number(n2 * r2 * this.image.channelCount);
      return U._api.HEAPU8.subarray(a2, a2 + o2);
    });
  }
  getChannelIndex(e30) {
    return this.image._channelOffset(e30);
  }
  getColor(e30, t3) {
    let n2 = this.getArea(e30, t3, 1, 1), r2 = Array.from(n2), i2 = this.image._channelOffset(h.Index);
    if (i2 >= 0 && r2.splice(i2, 1), r2.length === 0) return null;
    if (r2.length === 1) return new T(r2[0], r2[0], r2[0]);
    if (r2.length === 2) return new T(r2[0], r2[0], r2[0], r2[1]);
    let a2 = this.image._channelOffset(h.Black) >= 0, o2 = this.image._channelOffset(h.Alpha) >= 0;
    return a2 ? r2.length === 4 || !o2 ? new T(r2[0], r2[1], r2[2], r2[3], de.max) : new T(r2[0], r2[1], r2[2], r2[3], r2[4]) : r2.length === 3 || !o2 ? new T(r2[0], r2[1], r2[2]) : new T(r2[0], r2[1], r2[2], r2[3]);
  }
  getPixel(e30, t3) {
    return this.getArea(e30, t3, 1, 1);
  }
  setArea(e30, t3, n2, r2, i2) {
    j.usePointer((a2) => {
      let o2 = i2 instanceof Uint8Array ? i2 : new Uint8Array(i2);
      xe(o2, (i3) => {
        let s2 = E(o2.length);
        U._api._PixelCollection_SetArea(this._instance, E(e30), E(t3), E(n2), E(r2), i3, s2, a2);
      });
    });
  }
  setPixel(e30, t3, n2) {
    n2 instanceof Uint8Array, this.setArea(e30, t3, 1, 1, n2);
  }
  toByteArray(e30, t3, n2, r2, i2) {
    return this.use(e30, t3, n2, r2, i2, (e31) => {
      if (e31 === U._api._NullPointer) return null;
      let t4 = Number(n2 * r2 * i2.length), a2 = Number(e31);
      return U._api.HEAPU8.slice(a2, a2 + t4);
    });
  }
  use(e30, t3, n2, r2, i2, a2) {
    return w(i2, (i3) => j.use((o2) => {
      let s2 = U._api._PixelCollection_ToByteArray(this._instance, E(e30), E(t3), E(n2), E(r2), i3, o2.ptr);
      return o2.check(() => {
        let e31 = a2(s2);
        return s2 = U._api._MagickMemory_Relinquish(s2), e31;
      }, () => (s2 = U._api._MagickMemory_Relinquish(s2), null));
    }));
  }
};
var qe = {
  Undefined: 0,
  Average: 1,
  Brightness: 2,
  Lightness: 3,
  MS: 4,
  Rec601Luma: 5,
  Rec601Luminance: 6,
  Rec709Luma: 7,
  Rec709Luminance: 8,
  RMS: 9
};
var Je = {
  Undefined: 0,
  Average: 1,
  Average9: 2,
  Average16: 3,
  Background: 4,
  Bilinear: 5,
  Blend: 6,
  Catrom: 7,
  Integer: 8,
  Mesh: 9,
  Nearest: 10,
  Spline: 11
};
var Ye = class e24 {
  constructor(e30, t3, n2) {
    __publicField(this, "x");
    __publicField(this, "y");
    __publicField(this, "z");
    this.x = e30, this.y = t3, this.z = n2;
  }
  static _create(t3) {
    return t3 === U._api._NullPointer ? new e24(0, 0, 0) : new e24(U._api._PrimaryInfo_X_Get(t3), U._api._PrimaryInfo_Y_Get(t3), U._api._PrimaryInfo_Z_Get(t3));
  }
  _use(e30) {
    let t3 = U._api._NullPointer;
    try {
      t3 = U._api._PrimaryInfo_Create(), U._api._PrimaryInfo_X_Set(t3, this.x), U._api._PrimaryInfo_Y_Set(t3, this.y), U._api._PrimaryInfo_Z_Set(t3, this.z), e30(t3);
    } finally {
      U._api._PrimaryInfo_Dispose(t3);
    }
  }
};
var Xe = class {
  constructor(e30, t3) {
    __publicField(this, "channel");
    __publicField(this, "depth");
    __publicField(this, "entropy");
    __publicField(this, "kurtosis");
    __publicField(this, "maximum");
    __publicField(this, "mean");
    __publicField(this, "minimum");
    __publicField(this, "skewness");
    __publicField(this, "standardDeviation");
    this.channel = e30, this.depth = Number(U._api._ChannelStatistics_Depth_Get(t3)), this.entropy = U._api._ChannelStatistics_Entropy_Get(t3), this.kurtosis = U._api._ChannelStatistics_Kurtosis_Get(t3), this.maximum = U._api._ChannelStatistics_Maximum_Get(t3), this.mean = U._api._ChannelStatistics_Mean_Get(t3), this.minimum = U._api._ChannelStatistics_Minimum_Get(t3), this.skewness = U._api._ChannelStatistics_Skewness_Get(t3), this.standardDeviation = U._api._ChannelStatistics_StandardDeviation_Get(t3);
  }
};
var Ze = class e25 {
  constructor() {
    __publicField(this, "_channels", /* @__PURE__ */ new Map());
  }
  get channels() {
    return Array.from(this._channels.keys());
  }
  composite() {
    return this._channels.get(h.Composite);
  }
  getChannel(e30) {
    let t3 = this._channels.get(e30);
    return t3 === void 0 ? null : t3;
  }
  static _create(t3, n2, r2) {
    let i2 = new e25();
    return t3.channels.forEach((e30) => {
      r2 >> e30 & 1 && i2.addChannel(n2, e30);
    }), i2.addChannel(n2, h.Composite), i2;
  }
  addChannel(e30, t3) {
    let n2 = U._api._Statistics_GetInstance(e30, E(t3));
    n2 !== U._api._NullPointer && this._channels.set(t3, new Xe(t3, n2));
  }
};
var Qe = {
  Undefined: 0,
  Gradient: 1,
  Maximum: 2,
  Mean: 3,
  Median: 4,
  Minimum: 5,
  Mode: 6,
  Nonpeak: 7,
  RootMeanSquare: 8,
  StandardDeviation: 9
};
var R = class {
  static toArray(e30) {
    if (e30 === U._api._NullPointer) return null;
    let t3 = Number(U._api._StringInfo_Datum_Get(e30)), n2 = Number(U._api._StringInfo_Length_Get(e30));
    return U._api.HEAPU8.subarray(t3, t3 + n2);
  }
};
var $e = class {
  constructor(e30) {
    __publicField(this, "error");
    this.error = e30;
  }
};
var z = class t2 extends Ee {
  constructor(e30, t3) {
    super(e30, U._api._MagickImage_Dispose);
    __publicField(this, "_settings");
    __publicField(this, "_progress");
    __publicField(this, "_warning");
    __publicField(this, "contrast", () => this.contrastPrivate(true));
    __publicField(this, "inverseContrast", () => this.contrastPrivate(false));
    __publicField(this, "inverseOpaque", (e30, t3) => this.opaquePrivate(e30, t3, true));
    __publicField(this, "inverseTransparent", (e30) => this.transparentPrivate(e30, true));
    __publicField(this, "opaque", (e30, t3) => this.opaquePrivate(e30, t3, false));
    __publicField(this, "toString", () => `${this.format} ${this.width}x${this.height} ${this.depth}-bit ${te[this.colorSpace]}`);
    this._settings = t3, this._settings._onArtifact = this.onSettingsArtifactChanged.bind(this);
  }
  get animationDelay() {
    return Number(U._api._MagickImage_AnimationDelay_Get(this._instance));
  }
  set animationDelay(e30) {
    U._api._MagickImage_AnimationDelay_Set(this._instance, E(e30));
  }
  get animationIterations() {
    return Number(U._api._MagickImage_AnimationIterations_Get(this._instance));
  }
  set animationIterations(e30) {
    U._api._MagickImage_AnimationIterations_Set(this._instance, E(e30));
  }
  get animationTicksPerSecond() {
    return Number(U._api._MagickImage_AnimationTicksPerSecond_Get(this._instance));
  }
  set animationTicksPerSecond(e30) {
    U._api._MagickImage_AnimationTicksPerSecond_Set(this._instance, E(e30));
  }
  get artifactNames() {
    let e30 = [];
    U._api._MagickImage_ResetArtifactIterator(this._instance);
    let t3 = U._api._MagickImage_GetNextArtifactName(this._instance);
    for (; t3 !== U._api._NullPointer; ) e30.push(fe(t3)), t3 = U._api._MagickImage_GetNextArtifactName(this._instance);
    return e30;
  }
  get attributeNames() {
    let e30 = [];
    U._api._MagickImage_ResetAttributeIterator(this._instance);
    let t3 = U._api._MagickImage_GetNextAttributeName(this._instance);
    for (; t3 !== U._api._NullPointer; ) e30.push(fe(t3)), t3 = U._api._MagickImage_GetNextAttributeName(this._instance);
    return e30;
  }
  get backgroundColor() {
    let e30 = U._api._MagickImage_BackgroundColor_Get(this._instance);
    return T._create(e30);
  }
  set backgroundColor(e30) {
    e30._use((e31) => {
      U._api._MagickImage_BackgroundColor_Set(this._instance, e31);
    });
  }
  get baseHeight() {
    return Number(U._api._MagickImage_BaseHeight_Get(this._instance));
  }
  get baseWidth() {
    return Number(U._api._MagickImage_BaseWidth_Get(this._instance));
  }
  get blackPointCompensation() {
    return x(U._api._MagickImage_BlackPointCompensation_Get(this._instance));
  }
  set blackPointCompensation(e30) {
    U._api._MagickImage_BlackPointCompensation_Set(this._instance, b(e30));
  }
  get borderColor() {
    let e30 = U._api._MagickImage_BorderColor_Get(this._instance);
    return T._create(e30);
  }
  set borderColor(e30) {
    e30._use((e31) => {
      U._api._MagickImage_BorderColor_Set(this._instance, e31);
    });
  }
  get boundingBox() {
    return this.useExceptionPointer((e30) => {
      let t3 = U._api._MagickImage_BoundingBox_Get(this._instance, e30), n2 = D._fromRectangle(t3);
      return n2.width === 0 || n2.height === 0 ? null : n2;
    });
  }
  get channelCount() {
    return Number(U._api._MagickImage_ChannelCount_Get(this._instance));
  }
  get channels() {
    let e30 = [];
    return [
      h.Red,
      h.Green,
      h.Blue,
      h.Black,
      h.Alpha
    ].forEach((t3) => {
      U._api._MagickImage_HasChannel(this._instance, E(t3)) && e30.push(t3);
    }), e30;
  }
  get chromaticity() {
    return new ee(Ye._create(U._api._MagickImage_ChromaRed_Get(this._instance)), Ye._create(U._api._MagickImage_ChromaGreen_Get(this._instance)), Ye._create(U._api._MagickImage_ChromaBlue_Get(this._instance)), Ye._create(U._api._MagickImage_ChromaWhite_Get(this._instance)));
  }
  set chromaticity(e30) {
    new Ye(e30.blue.x, e30.blue.y, e30.blue.z)._use((e31) => U._api._MagickImage_ChromaBlue_Set(this._instance, e31)), new Ye(e30.green.x, e30.green.y, e30.green.z)._use((e31) => U._api._MagickImage_ChromaGreen_Set(this._instance, e31)), new Ye(e30.red.x, e30.red.y, e30.red.z)._use((e31) => U._api._MagickImage_ChromaRed_Set(this._instance, e31)), new Ye(e30.white.x, e30.white.y, e30.white.z)._use((e31) => U._api._MagickImage_ChromaWhite_Set(this._instance, e31));
  }
  get classType() {
    return Number(U._api._MagickImage_ClassType_Get(this._instance));
  }
  set classType(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_ClassType_Set(this._instance, E(e30), t3);
    });
  }
  get colorFuzz() {
    return L._fromQuantum(U._api._MagickImage_ColorFuzz_Get(this._instance));
  }
  set colorFuzz(e30) {
    let t3 = e30._toQuantum();
    U._api._MagickImage_ColorFuzz_Set(this._instance, t3), this._settings._colorFuzz = t3;
  }
  get colormapSize() {
    return Number(U._api._MagickImage_ColormapSize_Get(this._instance));
  }
  set colormapSize(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_ColormapSize_Set(this._instance, E(e30), t3);
    });
  }
  get colorSpace() {
    return Number(U._api._MagickImage_ColorSpace_Get(this._instance));
  }
  set colorSpace(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_ColorSpace_Set(this._instance, E(e30), t3);
    });
  }
  get colorType() {
    return this.settings.colorType === void 0 ? Number(U._api._MagickImage_ColorType_Get(this._instance)) : this.settings.colorType;
  }
  set colorType(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_ColorType_Set(this._instance, E(e30), t3);
    });
  }
  get comment() {
    return this.getAttribute("comment");
  }
  set comment(e30) {
    e30 === null ? this.removeAttribute("comment") : this.setAttribute("comment", e30);
  }
  get compose() {
    return Number(U._api._MagickImage_Compose_Get(this._instance));
  }
  set compose(e30) {
    U._api._MagickImage_Compose_Set(this._instance, E(e30));
  }
  get compression() {
    return Number(U._api._MagickImage_Compression_Get(this._instance));
  }
  get density() {
    return new _e(U._api._MagickImage_ResolutionX_Get(this._instance), U._api._MagickImage_ResolutionY_Get(this._instance), Number(U._api._MagickImage_ResolutionUnits_Get(this._instance)));
  }
  set density(e30) {
    U._api._MagickImage_ResolutionX_Set(this._instance, e30.x), U._api._MagickImage_ResolutionY_Set(this._instance, e30.y), U._api._MagickImage_ResolutionUnits_Set(this._instance, E(e30.units));
  }
  get depth() {
    return Number(U._api._MagickImage_Depth_Get(this._instance));
  }
  set depth(e30) {
    U._api._MagickImage_Depth_Set(this._instance, E(e30));
  }
  get endian() {
    return Number(U._api._MagickImage_Endian_Get(this._instance));
  }
  set endian(e30) {
    U._api._MagickImage_Endian_Set(this._instance, E(e30));
  }
  get fileName() {
    return S(U._api._MagickImage_FileName_Get(this._instance));
  }
  get filterType() {
    return Number(U._api._MagickImage_FilterType_Get(this._instance));
  }
  set filterType(e30) {
    U._api._MagickImage_FilterType_Set(this._instance, E(e30));
  }
  get format() {
    return S(U._api._MagickImage_Format_Get(this._instance), "");
  }
  set format(e30) {
    w(e30.toString(), (e31) => U._api._MagickImage_Format_Set(this._instance, e31));
  }
  get gamma() {
    return U._api._MagickImage_Gamma_Get(this._instance);
  }
  get gifDisposeMethod() {
    return Number(U._api._MagickImage_GifDisposeMethod_Get(this._instance));
  }
  set gifDisposeMethod(e30) {
    U._api._MagickImage_GifDisposeMethod_Set(this._instance, E(e30));
  }
  get hasAlpha() {
    return x(U._api._MagickImage_HasAlpha_Get(this._instance));
  }
  set hasAlpha(e30) {
    this.useExceptionPointer((t3) => {
      e30 && this.alpha(m.Opaque), U._api._MagickImage_HasAlpha_Set(this._instance, b(e30), t3);
    });
  }
  get height() {
    return Number(U._api._MagickImage_Height_Get(this._instance));
  }
  get interlace() {
    return Number(U._api._MagickImage_Interlace_Get(this._instance));
  }
  get interpolate() {
    return Number(U._api._MagickImage_Interpolate_Get(this._instance));
  }
  set interpolate(e30) {
    U._api._MagickImage_Interpolate_Set(this._instance, E(e30));
  }
  get isOpaque() {
    return this.useExceptionPointer((e30) => x(U._api._MagickImage_IsOpaque_Get(this._instance, e30)));
  }
  get label() {
    return this.getAttribute("label");
  }
  set label(e30) {
    e30 === null ? this.removeAttribute("label") : this.setAttribute("label", e30);
  }
  get matteColor() {
    let e30 = U._api._MagickImage_MatteColor_Get(this._instance);
    return T._create(e30);
  }
  set matteColor(e30) {
    e30._use((e31) => {
      U._api._MagickImage_MatteColor_Set(this._instance, e31);
    });
  }
  get metaChannelCount() {
    return Number(U._api._MagickImage_MetaChannelCount_Get(this._instance));
  }
  set metaChannelCount(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_MetaChannelCount_Set(this._instance, E(e30), t3);
    });
  }
  get onProgress() {
    return this._progress;
  }
  set onProgress(e30) {
    e30 === void 0 ? this.disposeProgressDelegate() : it.setProgressDelegate(this), this._progress = e30;
  }
  get onWarning() {
    return this._warning;
  }
  set onWarning(e30) {
    this._warning = e30;
  }
  get orientation() {
    return Number(U._api._MagickImage_Orientation_Get(this._instance));
  }
  set orientation(e30) {
    U._api._MagickImage_Orientation_Set(this._instance, E(e30));
  }
  get page() {
    let e30 = U._api._MagickImage_Page_Get(this._instance);
    return D._fromRectangle(e30);
  }
  set page(e30) {
    e30._toRectangle((e31) => {
      U._api._MagickImage_Page_Set(this._instance, e31);
    });
  }
  get profileNames() {
    let e30 = [];
    U._api._MagickImage_ResetProfileIterator(this._instance);
    let t3 = U._api._MagickImage_GetNextProfileName(this._instance);
    for (; t3 !== U._api._NullPointer; ) e30.push(fe(t3)), t3 = U._api._MagickImage_GetNextProfileName(this._instance);
    return e30;
  }
  get quality() {
    return Number(U._api._MagickImage_Quality_Get(this._instance));
  }
  set quality(e30) {
    let t3 = e30 < 1 ? 1 : e30;
    t3 = t3 > 100 ? 100 : t3, U._api._MagickImage_Quality_Set(this._instance, E(t3)), this._settings._quality = t3;
  }
  get renderingIntent() {
    return Number(U._api._MagickImage_RenderingIntent_Get(this._instance));
  }
  set renderingIntent(e30) {
    U._api._MagickImage_RenderingIntent_Set(this._instance, E(e30));
  }
  get settings() {
    return this._settings;
  }
  get signature() {
    return this.useExceptionPointer((e30) => S(U._api._MagickImage_Signature_Get(this._instance, e30)));
  }
  get totalColors() {
    return this.useExceptionPointer((e30) => Number(U._api._MagickImage_TotalColors_Get(this._instance, e30)));
  }
  get virtualPixelMethod() {
    return Number(U._api._MagickImage_VirtualPixelMethod_Get(this._instance));
  }
  set virtualPixelMethod(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_VirtualPixelMethod_Set(this._instance, E(e30), t3);
    });
  }
  get width() {
    return Number(U._api._MagickImage_Width_Get(this._instance));
  }
  adaptiveBlur(e30 = 0, t3 = 1) {
    this.useException((n2) => {
      let r2 = U._api._MagickImage_AdaptiveBlur(this._instance, e30, t3, n2.ptr);
      this._setInstance(r2, n2);
    });
  }
  adaptiveResize(e30, t3) {
    let n2 = typeof e30 == "number" ? new D(0, 0, e30, t3) : e30;
    this.useException((e31) => {
      w(n2.toString(), (t4) => {
        let n3 = U._api._MagickImage_AdaptiveResize(this._instance, t4, e31.ptr);
        this._setInstance(n3, e31);
      });
    });
  }
  adaptiveSharpen(e30, t3, n2) {
    let r2 = 0, i2 = t3 ?? 1, a2 = n2 ?? g.Undefined;
    e30 !== void 0 && (t3 === void 0 ? a2 = e30 : r2 = e30), this.useException((e31) => {
      let t4 = U._api._MagickImage_AdaptiveSharpen(this._instance, r2, i2, E(a2), e31.ptr);
      this._setInstance(t4, e31);
    });
  }
  adaptiveThreshold(e30, t3, n2, r2) {
    let i2 = n2 instanceof L ? n2._toQuantum() : 0, a2 = r2 ?? g.Undefined;
    typeof n2 == "number" && (a2 = n2), this.useException((n3) => {
      let r3 = U._api._MagickImage_AdaptiveThreshold(this._instance, E(e30), E(t3), i2, E(a2), n3.ptr);
      this._setInstance(r3, n3);
    });
  }
  addNoise(e30, t3, n2) {
    let r2 = 1, i2 = n2 ?? g.Undefined;
    t3 !== void 0 && (n2 === void 0 ? i2 = t3 : r2 = t3), this.useException((t4) => {
      let n3 = U._api._MagickImage_AddNoise(this._instance, E(e30), r2, E(i2), t4.ptr);
      this._setInstance(n3, t4);
    });
  }
  affineTransform(e30) {
    this.useException((t3) => {
      let n2 = U._api._MagickImage_AffineTransform(this._instance, e30.scaleX, e30.scaleY, e30.shearX, e30.shearY, e30.translateX, e30.translateY, t3.ptr);
      this._setInstance(n2, t3);
    });
  }
  alpha(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_SetAlpha(this._instance, E(e30), t3);
    });
  }
  annotate(e30, t3, n2, r2) {
    return this.useExceptionPointer((i2) => this._settings._drawing._use((a2) => {
      w(e30, (e31) => {
        let o2 = null, s2 = M.Undefined, c2 = 0;
        typeof t3 == "object" ? (o2 = t3.toString(), n2 !== void 0 && (s2 = n2), r2 !== void 0 && (c2 = r2)) : (s2 = t3, n2 !== void 0 && (c2 = n2)), w(o2, (t4) => {
          U._api._MagickImage_Annotate(this._instance, a2._instance, e31, t4, E(s2), c2, i2);
        });
      });
    }));
  }
  autoGamma(e30) {
    this.useExceptionPointer((t3) => {
      let n2 = this.valueOrDefault(e30, g.Composite);
      U._api._MagickImage_AutoGamma(this._instance, E(n2), t3);
    });
  }
  autoLevel(e30) {
    this.useExceptionPointer((t3) => {
      let n2 = this.valueOrDefault(e30, g.Undefined);
      U._api._MagickImage_AutoLevel(this._instance, E(n2), t3);
    });
  }
  autoOrient() {
    this.useException((e30) => {
      let t3 = U._api._MagickImage_AutoOrient(this._instance, e30.ptr);
      this._setInstance(t3, e30);
    });
  }
  autoThreshold(e30) {
    this.useException((t3) => {
      U._api._MagickImage_AutoThreshold(this._instance, E(e30), t3.ptr);
    });
  }
  bilateralBlur(e30, t3, n2, r2, i2) {
    let a2 = this.valueOrComputedDefault(r2 === void 0 ? void 0 : n2, () => Math.sqrt(Number(e30 * e30 + t3 * t3))), o2 = this.valueOrDefault(r2, a2 * 0.25), s2 = this.valueOrDefault(r2 === void 0 ? n2 : i2, g.Undefined);
    this.useException((n3) => {
      let r3 = U._api._MagickImage_BilateralBlur(this._instance, E(e30), E(t3), a2, o2, E(s2), n3.ptr);
      this._setInstance(r3, n3);
    });
  }
  blackThreshold(e30, t3) {
    let n2 = this.valueOrDefault(t3, g.Composite);
    this.useException((t4) => {
      w(e30.toString(), (e31) => {
        U._api._MagickImage_BlackThreshold(this._instance, e31, E(n2), t4.ptr);
      });
    });
  }
  blueShift(e30 = 1.5) {
    this.useException((t3) => {
      let n2 = U._api._MagickImage_BlueShift(this._instance, e30, t3.ptr);
      this._setInstance(n2, t3);
    });
  }
  blur(e30, t3, n2) {
    let r2 = 0, i2 = this.valueOrDefault(t3, 1), a2 = this.valueOrDefault(n2, g.Undefined);
    e30 !== void 0 && (t3 === void 0 ? a2 = e30 : r2 = e30), this.useException((e31) => {
      let t4 = U._api._MagickImage_Blur(this._instance, r2, i2, E(a2), e31.ptr);
      this._setInstance(t4, e31);
    });
  }
  border(e30, t3) {
    let n2 = new D(0, 0, e30, this.valueOrDefault(t3, e30));
    this.useException((e31) => {
      n2._toRectangle((t4) => {
        let n3 = U._api._MagickImage_Border(this._instance, t4, e31.ptr);
        this._setInstance(n3, e31);
      });
    });
  }
  brightnessContrast(e30, t3, n2) {
    let r2 = this.valueOrDefault(n2, g.Undefined);
    this.useException((n3) => {
      U._api._MagickImage_BrightnessContrast(this._instance, e30.toDouble(), t3.toDouble(), E(r2), n3.ptr);
    });
  }
  cannyEdge(e30, t3, n2, r2) {
    let i2 = this.valueOrDefault(e30, 0), a2 = this.valueOrDefault(t3, 1), o2 = this.valueOrDefault(n2, new L(10)).toDouble() / 100, s2 = this.valueOrDefault(r2, new L(30)).toDouble() / 100;
    this.useException((e31) => {
      let t4 = U._api._MagickImage_CannyEdge(this._instance, i2, a2, o2, s2, e31.ptr);
      this._setInstance(t4, e31);
    });
  }
  charcoal(e30 = 0, t3 = 1) {
    this.useException((n2) => {
      let r2 = U._api._MagickImage_Charcoal(this._instance, e30, t3, n2.ptr);
      this._setInstance(r2, n2);
    });
  }
  chop(e30) {
    this.useException((t3) => {
      e30._toRectangle((e31) => {
        let n2 = U._api._MagickImage_Chop(this._instance, e31, t3.ptr);
        this._setInstance(n2, t3);
      });
    });
  }
  chopHorizontal(e30, t3) {
    this.chop(new D(e30, 0, t3, 0));
  }
  chopVertical(e30, t3) {
    this.chop(new D(0, e30, 0, t3));
  }
  clahe(e30, t3, n2, r2) {
    this.useExceptionPointer((i2) => {
      let a2 = E(e30 instanceof L ? e30.multiply(this.width) : e30), o2 = E(t3 instanceof L ? t3.multiply(this.height) : t3);
      U._api._MagickImage_Clahe(this._instance, a2, o2, E(n2), r2, i2);
    });
  }
  clone(e30) {
    return t2._clone(this)._use(e30);
  }
  cloneArea(e30, n2) {
    return j.usePointer((r2) => e30._toRectangle((i2) => He._use(0, 0, (a2) => {
      let o2 = U._api._MagickImage_CloneArea(this._instance, E(e30.width), E(e30.height), r2);
      return U._api._MagickImage_CopyPixels(o2, this._instance, i2, a2, E(g.Undefined), r2), n2(new t2(o2, this._settings));
    })));
  }
  clut(e30, t3, n2) {
    let r2 = this.valueOrDefault(t3, Je.Undefined), i2 = this.valueOrDefault(n2, g.Undefined);
    this.useExceptionPointer((t4) => {
      U._api._MagickImage_Clut(this._instance, e30._instance, E(r2), E(i2), t4);
    });
  }
  colorAlpha(e30) {
    if (!this.hasAlpha) return;
    let n2 = t2.create();
    n2.read(e30, this.width, this.height), n2.composite(this, le.SrcOver, new he(0, 0)), this._instance = n2._instance;
  }
  colorDecisionList(e30) {
    this.useExceptionPointer((t3) => {
      w(e30, (e31) => {
        U._api._MagickImage_ColorDecisionList(this._instance, e31, t3);
      });
    });
  }
  colorMatrix(e30) {
    Se._use(e30, (e31) => {
      this.useException((t3) => {
        let n2 = U._api._MagickImage_ColorMatrix(this._instance, e31, t3.ptr);
        this._setInstance(n2, t3);
      });
    });
  }
  compare(e30, n2, r2, i2) {
    let a2 = n2 instanceof ce, o2 = a2 ? n2.metric : n2, s2 = r2;
    i2 !== void 0 && (s2 = i2);
    let c2 = g.Undefined;
    if (typeof s2 != "function") return s2 !== void 0 && (c2 = s2), this.useExceptionPointer((t3) => U._api._MagickImage_CompareDistortion(this._instance, e30._instance, E(o2), E(c2), t3));
    r2 !== void 0 && typeof r2 != "function" && (c2 = r2);
    let l2 = ze.use(this, (r3) => (a2 && n2._setArtifacts(r3), we.use((n3) => {
      let r4 = this.useExceptionPointer((t3) => U._api._MagickImage_Compare(this._instance, e30._instance, E(o2), E(c2), n3.ptr, t3)), i3 = n3.value, a3 = t2._createFromImage(r4, this._settings);
      return se._create(i3, a3);
    })));
    return l2.difference._use(() => s2(l2));
  }
  composite(e30, t3, n2, r2, i2) {
    let a2 = 0, o2 = 0, s2 = le.In, c2 = g.All, l2 = null;
    t3 instanceof he ? (a2 = t3.x, o2 = t3.y) : t3 !== void 0 && (s2 = t3), n2 instanceof he ? (a2 = n2.x, o2 = n2.y) : typeof n2 == "string" ? l2 = n2 : n2 !== void 0 && (c2 = n2), typeof r2 == "string" ? l2 = r2 : r2 !== void 0 && (c2 = r2), i2 !== void 0 && (c2 = i2), l2 !== null && this.setArtifact("compose:args", l2), this.useExceptionPointer((t4) => {
      U._api._MagickImage_Composite(this._instance, e30._instance, E(a2), E(o2), E(s2), E(c2), t4);
    }), l2 !== null && this.removeArtifact("compose:args");
  }
  compositeGravity(e30, t3, n2, r2, i2, a2) {
    let o2 = 0, s2 = 0, c2 = le.In, l2 = g.All, u2 = null;
    n2 instanceof he ? (o2 = n2.x, s2 = n2.y) : n2 !== void 0 && (c2 = n2), r2 instanceof he ? (o2 = r2.x, s2 = r2.y) : typeof r2 == "string" ? u2 = r2 : r2 !== void 0 && (l2 = r2), typeof i2 == "string" ? u2 = i2 : i2 !== void 0 && (l2 = i2), a2 !== void 0 && (l2 = a2), u2 !== null && this.setArtifact("compose:args", u2), this.useExceptionPointer((n3) => {
      U._api._MagickImage_CompositeGravity(this._instance, e30._instance, E(t3), E(o2), E(s2), E(c2), E(l2), n3);
    }), u2 !== null && this.removeArtifact("compose:args");
  }
  connectedComponents(e30) {
    let t3 = typeof e30 == "number" ? new ge(e30) : e30;
    return ze.use(this, (e31) => (t3._setArtifacts(e31), this.useException((e32) => Te.use((n2) => {
      try {
        let r2 = U._api._MagickImage_ConnectedComponents(this._instance, E(t3.connectivity), n2.ptr, e32.ptr);
        return this._setInstance(r2, e32), O._create(n2.value, Number(this.colormapSize));
      } finally {
        n2.value !== U._api._NullPointer && U._api._ConnectedComponent_DisposeList(n2.value);
      }
    }))));
  }
  contrastStretch(e30, t3, n2) {
    let r2 = Number(this.width * this.height), i2 = e30.multiply(r2), a2 = 0, o2 = this.valueOrDefault(n2, g.Undefined);
    t3 instanceof L ? a2 = r2 - t3.multiply(r2) : (a2 = r2 - e30.multiply(r2), t3 !== void 0 && (o2 = t3)), this.useExceptionPointer((e31) => {
      U._api._MagickImage_ContrastStretch(this._instance, i2, a2, E(o2), e31);
    });
  }
  convolve(e30) {
    Se._use(e30, (e31) => {
      this.useException((t3) => {
        let n2 = U._api._MagickImage_Convolve(this._instance, e31, t3.ptr);
        this._setInstance(n2, t3);
      });
    });
  }
  static create(e30, n2, r2) {
    let i2 = new t2(t2.createInstance(), new Fe());
    return e30 !== void 0 && i2.readOrPing(false, e30, n2, r2), i2;
  }
  crop(e30, t3, n2) {
    let r2, i2;
    typeof e30 == "number" ? t3 !== void 0 && (r2 = new D(e30, t3), i2 = this.valueOrDefault(n2, M.Undefined)) : (r2 = e30, i2 = this.valueOrDefault(t3, M.Undefined)), this.useException((e31) => {
      w(r2.toString(), (t4) => {
        let n3 = U._api._MagickImage_Crop(this._instance, t4, E(i2), e31.ptr);
        this._setInstance(n3, e31);
      });
    });
  }
  cropToTiles(e30, t3, n2) {
    let r2, i2;
    return typeof e30 == "number" && typeof t3 == "number" && n2 !== void 0 ? (r2 = new D(0, 0, e30, t3), i2 = n2) : typeof e30 != "number" && typeof t3 != "number" && (r2 = e30, i2 = t3), this.useException((e31) => w(r2.toString(), (t4) => {
      let n3 = U._api._MagickImage_CropToTiles(this._instance, t4, e31.ptr);
      return Be._createFromImages(n3, this._settings, (e32) => i2(e32));
    }));
  }
  cycleColormap(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_CycleColormap(this._instance, E(e30), t3);
    });
  }
  decipher(e30) {
    this.useExceptionPointer((t3) => {
      w(e30, (e31) => {
        U._api._MagickImage_Decipher(this._instance, e31, t3);
      });
    });
  }
  deskew(e30, t3) {
    return ze.use(this, (n2) => {
      t3 !== void 0 && n2.setArtifact("deskew:auto-crop", t3), this.useException((t4) => {
        let n3 = U._api._MagickImage_Deskew(this._instance, e30._toQuantum(), t4.ptr);
        this._setInstance(n3, t4);
      });
      let r2 = Number(this.getArtifact("deskew:angle"));
      return isNaN(r2) ? 0 : r2;
    });
  }
  despeckle() {
    this.useException((e30) => {
      let t3 = U._api._MagickImage_Despeckle(this._instance, e30.ptr);
      this._setInstance(t3, e30);
    });
  }
  determineBitDepth(e30) {
    let t3 = this.valueOrDefault(e30, g.Undefined);
    return this.useExceptionPointer((e31) => Number(U._api._MagickImage_DetermineBitDepth(this._instance, E(t3), e31)));
  }
  distort(e30, t3) {
    ze.use(this, (n2) => {
      let r2, i2 = 0;
      typeof e30 == "number" ? r2 = e30 : (r2 = e30.method, i2 = b(e30.bestFit), e30._setArtifacts(n2)), this.useException((e31) => {
        be(t3, (n3) => {
          let a2 = U._api._MagickImage_Distort(this._instance, E(r2), i2, n3, E(t3.length), e31.ptr);
          this._setInstance(a2, e31);
        });
      });
    });
  }
  draw(...e30) {
    let t3 = e30.flat();
    t3.length !== 0 && Oe._use(this, (e31) => {
      e31.draw(t3);
    });
  }
  edge(e30) {
    this.useException((t3) => {
      let n2 = U._api._MagickImage_Edge(this._instance, e30, t3.ptr);
      this._setInstance(n2, t3);
    });
  }
  emboss(e30 = 0, t3 = 1) {
    this.useException((n2) => {
      let r2 = U._api._MagickImage_Emboss(this._instance, e30, t3, n2.ptr);
      this._setInstance(r2, n2);
    });
  }
  encipher(e30) {
    this.useExceptionPointer((t3) => {
      w(e30, (e31) => {
        U._api._MagickImage_Encipher(this._instance, e31, t3);
      });
    });
  }
  equalize(e30) {
    this.useExceptionPointer((t3) => {
      let n2 = this.valueOrDefault(e30, g.Undefined);
      U._api._MagickImage_Equalize(this._instance, E(n2), t3);
    });
  }
  evaluate(e30, t3, n2, r2) {
    if (typeof t3 == "number") {
      if (Array.isArray(n2)) {
        let r4 = n2;
        be(r4, (n3) => {
          this.useExceptionPointer((i3) => {
            U._api._MagickImage_EvaluateFunction(this._instance, E(e30), E(t3), n3, E(r4.length), i3);
          });
        });
        return;
      }
      let r3 = t3, i2 = typeof n2 == "number" ? n2 : n2._toQuantum();
      this.useExceptionPointer((t4) => {
        U._api._MagickImage_EvaluateOperator(this._instance, E(e30), E(r3), i2, t4);
      });
    } else if (r2 !== void 0) {
      if (typeof n2 != "number") throw new y("this should not happen");
      let i2 = t3, a2 = n2, o2 = typeof r2 == "number" ? r2 : r2._toQuantum();
      if (i2.isPercentage) throw new y("percentage is not supported");
      this.useExceptionPointer((t4) => {
        Ve.use(this, i2, (n3) => {
          U._api._MagickImage_EvaluateGeometry(this._instance, E(e30), n3, E(a2), o2, t4);
        });
      });
    }
  }
  extent(e30, t3, n2) {
    let r2 = M.Undefined, i2;
    typeof e30 == "number" ? typeof t3 == "number" && (i2 = new D(e30, t3)) : i2 = e30, typeof t3 == "number" ? r2 = t3 : t3 !== void 0 && (this.backgroundColor = t3), typeof n2 == "number" ? r2 = n2 : n2 !== void 0 && (this.backgroundColor = n2), this.useException((e31) => {
      w(i2.toString(), (t4) => {
        let n3 = U._api._MagickImage_Extent(this._instance, t4, E(r2), e31.ptr);
        this._setInstance(n3, e31);
      });
    });
  }
  flip() {
    this.useException((e30) => {
      let t3 = U._api._MagickImage_Flip(this._instance, e30.ptr);
      this._setInstance(t3, e30);
    });
  }
  floodFill(e30, t3, n2, r2) {
    this.floodFillPrivate(e30, t3, n2, r2, false);
  }
  flop() {
    this.useException((e30) => {
      let t3 = U._api._MagickImage_Flop(this._instance, e30.ptr);
      this._setInstance(t3, e30);
    });
  }
  formatExpression(e30) {
    return this.useExceptionPointer((t3) => this._settings._use((n2) => w(e30, (e31) => {
      let r2 = U._api._MagickImage_FormatExpression(this._instance, n2._instance, e31, t3);
      return pe(U._api, r2);
    })));
  }
  frame(e30, t3, n2, r2) {
    let i2;
    if (e30 === void 0) i2 = new D(6, 6, 25, 25);
    else if (typeof e30 != "number") i2 = e30;
    else if (t3 === void 0) throw new y("invalid arguments");
    else if (n2 === void 0) i2 = new D(6, 6, e30, t3);
    else if (r2 === void 0) throw new y("invalid arguments");
    else i2 = new D(n2, r2, e30, t3);
    this.useException((e31) => {
      i2._toRectangle((t4) => {
        let n3 = U._api._MagickImage_Frame(this._instance, t4, e31.ptr);
        this._setInstance(n3, e31);
      });
    });
  }
  fx(e30, t3) {
    if (e30.length === 0) throw new y("The specified expression cannot be empty");
    let n2 = this.valueOrDefault(t3, g.All);
    this.useException((t4) => {
      w(e30, (e31) => {
        let r2 = U._api._MagickImage_Fx(this._instance, e31, E(n2), t4.ptr);
        this._setInstance(r2, t4);
      });
    });
  }
  gammaCorrect(e30, t3) {
    let n2 = this.valueOrDefault(t3, g.Undefined);
    this.useExceptionPointer((t4) => {
      U._api._MagickImage_GammaCorrect(this._instance, e30, E(n2), t4);
    });
  }
  gaussianBlur(e30, t3 = 1, n2 = g.Undefined) {
    this.useException((r2) => {
      let i2 = U._api._MagickImage_GaussianBlur(this._instance, e30, t3, E(n2), r2.ptr);
      this._setInstance(i2, r2);
    });
  }
  getArtifact(e30) {
    return w(e30, (e31) => S(U._api._MagickImage_GetArtifact(this._instance, e31)));
  }
  getAttribute(e30) {
    return this.useException((t3) => w(e30, (e31) => S(U._api._MagickImage_GetAttribute(this._instance, e31, t3.ptr))));
  }
  getColormapColor(e30) {
    let t3 = U._api._MagickImage_GetColormapColor(this._instance, E(e30));
    return t3 === U._api._NullPointer ? null : T._create(t3);
  }
  getColorProfile() {
    for (let e30 of ["icc", "icm"]) {
      let t3 = this.getProfilePrivate(e30);
      if (t3 !== null) return new ae(t3);
    }
    return null;
  }
  getPixels(e30) {
    if (this._settings._ping) throw new y("image contains no pixel data");
    return Ke._use(this, e30);
  }
  getProfile(e30) {
    let t3 = this.getProfilePrivate(e30);
    return t3 === null ? null : new ie(e30, t3);
  }
  getWriteMask(e30) {
    let n2 = this.useExceptionPointer((e31) => U._api._MagickImage_GetWriteMask(this._instance, e31)), r2 = n2 === U._api._NullPointer ? null : new t2(n2, new Fe());
    return r2 == null ? e30(r2) : r2._use(e30);
  }
  grayscale(e30 = qe.Undefined) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_Grayscale(this._instance, E(e30), t3);
    });
  }
  haldClut(e30, t3 = g.Undefined) {
    this.useExceptionPointer((n2) => {
      U._api._MagickImage_HaldClut(this._instance, e30._instance, E(t3), n2);
    });
  }
  hasProfile(e30) {
    return w(e30, (e31) => x(U._api._MagickImage_HasProfile(this._instance, e31)));
  }
  histogram() {
    let e30 = /* @__PURE__ */ new Map();
    return this.useExceptionPointer((t3) => {
      Te.use((n2) => {
        let r2 = U._api._MagickImage_Histogram(this._instance, n2.ptr, t3);
        if (r2 !== U._api._NullPointer) {
          let t4 = n2.value;
          for (let n3 = 0; n3 < t4; n3++) {
            let t5 = U._api._MagickColorCollection_Get(r2, E(n3)), i2 = T._create(t5), a2 = U._api._MagickColor_Count_Get(t5);
            e30.set(i2.toString(), a2);
          }
          U._api._MagickColorCollection_Dispose(r2);
        }
      });
    }), e30;
  }
  houghLine(e30 = 0, t3 = 0, n2 = 40) {
    this.useException((r2) => {
      let i2 = U._api._MagickImage_HoughLine(this._instance, E(e30), E(t3), E(n2), r2.ptr);
      this._setInstance(i2, r2);
    });
  }
  implode(e30, t3) {
    this.useException((n2) => {
      let r2 = U._api._MagickImage_Implode(this._instance, e30, E(t3), n2.ptr);
      this._setInstance(r2, n2);
    });
  }
  integral(e30) {
    let n2 = this.useExceptionPointer((e31) => U._api._MagickImage_Integral(this._instance, e31));
    return n2 === U._api._NullPointer ? e30(null) : new t2(n2, new Fe())._use(e30);
  }
  inverseFloodFill(e30, t3, n2, r2) {
    this.floodFillPrivate(e30, t3, n2, r2, true);
  }
  inverseLevel(e30, t3, n2, r2) {
    let i2 = this.valueOrDefault(n2, 1), a2 = this.valueOrDefault(r2, g.Composite);
    this.useExceptionPointer((n3) => {
      U._api._MagickImage_InverseLevel(this._instance, e30.toDouble(), t3._toQuantum(), i2, E(a2), n3);
    });
  }
  inverseLevelColors(e30, t3, n2) {
    this.levelColorsPrivate(true, e30, t3, n2);
  }
  inverseSigmoidalContrast(e30, t3, n2) {
    this.sigmoidalContrastPrivate(false, e30, t3, n2);
  }
  kmeans(e30) {
    ze.use(this, (t3) => {
      e30.seedColors !== void 0 && e30.seedColors.length > 0 && t3.setArtifact("kmeans:seed-colors", e30.seedColors), this.useExceptionPointer((t4) => {
        U._api._MagickImage_Kmeans(this._instance, E(e30.numberColors), E(e30.maxIterations), e30.tolerance, t4);
      });
    });
  }
  kuwahara(e30 = 0, t3 = 1) {
    this.useException((n2) => {
      let r2 = U._api._MagickImage_Kuwahara(this._instance, e30, t3, n2.ptr);
      this._setInstance(r2, n2);
    });
  }
  level(e30, t3, n2, r2) {
    let i2 = this.valueOrDefault(n2, 1), a2 = this.valueOrDefault(r2, g.Composite);
    this.useExceptionPointer((n3) => {
      U._api._MagickImage_Level(this._instance, e30.toDouble(), t3._toQuantum(), i2, E(a2), n3);
    });
  }
  levelColors(e30, t3, n2) {
    this.levelColorsPrivate(false, e30, t3, n2);
  }
  linearStretch(e30, t3) {
    this.useExceptionPointer((n2) => {
      U._api._MagickImage_LinearStretch(this._instance, e30.toDouble(), t3._toQuantum(), n2);
    });
  }
  liquidRescale(e30, t3) {
    let n2 = typeof e30 == "number" ? new D(e30, t3) : e30;
    this.useException((e31) => {
      w(n2.toString(), (t4) => {
        let r2 = U._api._MagickImage_LiquidRescale(this._instance, t4, Number(n2.x), Number(n2.y), e31.ptr);
        this._setInstance(r2, e31);
      });
    });
  }
  lower(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_RaiseOrLower(this._instance, E(e30), 0, t3);
    });
  }
  magnify() {
    this.useException((e30) => {
      let t3 = U._api._MagickImage_Magnify(this._instance, e30.ptr);
      this._setInstance(t3, e30);
    });
  }
  meanShift(e30, t3 = e30, n2 = new L(10)) {
    let r2 = typeof t3 == "number" ? t3 : e30, i2 = t3 instanceof L ? t3 : n2;
    this.useException((t4) => {
      let n3 = U._api._MagickImage_MeanShift(this._instance, E(e30), E(r2), i2._toQuantum(), t4.ptr);
      this._setInstance(n3, t4);
    });
  }
  medianFilter(e30 = 0) {
    this.useException((t3) => {
      let n2 = U._api._MagickImage_Statistic(this._instance, E(Qe.Median), E(e30), E(e30), t3.ptr);
      this._setInstance(n2, t3);
    });
  }
  minify() {
    this.useException((e30) => {
      let t3 = U._api._MagickImage_Minify(this._instance, e30.ptr);
      this._setInstance(t3, e30);
    });
  }
  modulate(e30, t3, n2) {
    let r2 = this.valueOrDefault(t3, new L(100)), i2 = this.valueOrDefault(n2, new L(100));
    this.useExceptionPointer((t4) => {
      w(`${e30.toDouble()}/${r2.toDouble()}/${i2.toDouble()}`, (e31) => {
        U._api._MagickImage_Modulate(this._instance, e31, t4);
      });
    });
  }
  morphology(e30) {
    this.useException((t3) => {
      w(e30.kernel, (n2) => {
        let r2 = U._api._MagickImage_Morphology(this._instance, E(e30.method), n2, E(e30.channels), E(e30.iterations), t3.ptr);
        this._setInstance(r2, t3);
      });
    });
  }
  motionBlur(e30, t3, n2, r2 = g.Undefined) {
    this.useException((i2) => {
      let a2 = U._api._MagickImage_MotionBlur(this._instance, e30, t3, n2, E(r2), i2.ptr);
      this._setInstance(a2, i2);
    });
  }
  negate(e30) {
    this.useExceptionPointer((t3) => {
      let n2 = this.valueOrDefault(e30, g.Undefined);
      U._api._MagickImage_Negate(this._instance, 0, E(n2), t3);
    });
  }
  negateGrayScale(e30) {
    this.useExceptionPointer((t3) => {
      let n2 = this.valueOrDefault(e30, g.Undefined);
      U._api._MagickImage_Negate(this._instance, 1, E(n2), t3);
    });
  }
  normalize(e30 = g.Undefined) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_Normalize(this._instance, E(e30), t3);
    });
  }
  oilPaint(e30 = 3) {
    this.useException((t3) => {
      let n2 = U._api._MagickImage_OilPaint(this._instance, e30, 0, t3.ptr);
      this._setInstance(n2, t3);
    });
  }
  orderedDither(e30, t3 = g.Undefined) {
    this.useExceptionPointer((n2) => {
      w(e30, (e31) => {
        U._api._MagickImage_OrderedDither(this._instance, e31, E(t3), n2);
      });
    });
  }
  perceptualHash(e30) {
    let t3 = this.valueOrDefault(e30, Ge._defaultColorspaces());
    return Ge._validateColorSpaces(t3), ze.use(this, (e31) => {
      let n2 = t3.map((e32) => te[e32]).join(",");
      return e31.setArtifact("phash:colorspaces", n2), this.useExceptionPointer((e32) => {
        let n3 = U._api._MagickImage_PerceptualHash(this._instance, e32);
        try {
          return Ge._create(this, t3, n3);
        } finally {
          U._api._PerceptualHash_DisposeList(n3);
        }
      });
    });
  }
  ping(e30, t3) {
    this.readOrPing(true, e30, t3);
  }
  polaroid(e30, t3, n2) {
    this.useException((r2) => {
      this._settings._drawing._use((i2) => {
        w(e30, (e31) => {
          let a2 = U._api._MagickImage_Polaroid(this._instance, i2._instance, e31, t3, E(n2), r2.ptr);
          this._setInstance(a2, r2);
        });
      });
    });
  }
  posterize(e30, t3 = true, n2 = g.Undefined) {
    this.useExceptionPointer((r2) => {
      U._api._MagickImage_Posterize(this._instance, E(e30), E(b(t3)), E(n2), r2);
    });
  }
  quantize(e30) {
    let t3 = this.valueOrDefault(e30, new Re());
    return this.useException((e31) => {
      t3._use((t4) => {
        U._api._MagickImage_Quantize(this._instance, t4._instance, e31.ptr);
      });
    }), t3.measureErrors ? je._create(this) : null;
  }
  raise(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_RaiseOrLower(this._instance, E(e30), 1, t3);
    });
  }
  rangeThreshold(e30, t3, n2, r2) {
    let i2 = typeof e30 == "number" ? e30 : e30._toQuantum(), a2 = typeof t3 == "number" ? t3 : t3._toQuantum(), o2 = typeof n2 == "number" ? n2 : n2._toQuantum(), s2 = typeof r2 == "number" ? r2 : r2._toQuantum();
    this.useExceptionPointer((e31) => {
      U._api._MagickImage_RangeThreshold(this._instance, i2, a2, o2, s2, e31);
    });
  }
  read(e30, t3, n2) {
    this.readOrPing(false, e30, t3, n2);
  }
  readFromCanvas(e30, t3) {
    let n2 = e30.getContext("2d", t3);
    if (n2 === null) return;
    let r2 = n2.getImageData(0, 0, e30.width, e30.height), i2 = new Ie();
    i2.format = N.Rgba, i2.width = e30.width, i2.height = e30.height, this.useException((e31) => {
      this.readFromArray(r2.data, i2, e31);
    });
  }
  reduceNoise(e30 = 3) {
    this.useException((t3) => {
      let n2 = U._api._MagickImage_Statistic(this._instance, E(Qe.Nonpeak), E(e30), E(e30), t3.ptr);
      this._setInstance(n2, t3);
    });
  }
  removeArtifact(e30) {
    w(e30, (e31) => {
      U._api._MagickImage_RemoveArtifact(this._instance, e31);
    });
  }
  removeAttribute(e30) {
    w(e30, (e31) => {
      U._api._MagickImage_RemoveAttribute(this._instance, e31);
    });
  }
  removeProfile(e30) {
    w(typeof e30 == "string" ? e30 : e30.name, (e31) => {
      U._api._MagickImage_RemoveProfile(this._instance, e31);
    });
  }
  removeWriteMask() {
    this.useExceptionPointer((e30) => {
      U._api._MagickImage_SetWriteMask(this._instance, U._api._NullPointer, e30);
    });
  }
  resample(e30, t3, n2) {
    let r2, i2, a2 = this.filterType;
    typeof e30 == "number" ? (r2 = e30, i2 = t3, n2 !== void 0 && (a2 = n2)) : (r2 = e30.x, i2 = e30.y, t3 !== void 0 && (a2 = t3)), this.useException((e31) => {
      let t4 = U._api._MagickImage_Resample(this._instance, r2, i2, a2, e31.ptr);
      this._setInstance(t4, e31);
    });
  }
  resetPage() {
    this.page = new D(0, 0, 0, 0);
  }
  resize(e30, t3, n2) {
    let r2 = this.filterType, i2;
    typeof e30 == "number" ? (i2 = new D(e30, t3), n2 !== void 0 && (r2 = n2)) : (i2 = e30, t3 !== void 0 && (r2 = t3)), this.useException((e31) => {
      w(i2.toString(), (t4) => {
        let n3 = U._api._MagickImage_Resize(this._instance, t4, r2, e31.ptr);
        this._setInstance(n3, e31);
      });
    });
  }
  roll(e30, t3) {
    this.useException((n2) => {
      let r2 = U._api._MagickImage_Roll(this._instance, E(e30), E(t3), n2.ptr);
      this._setInstance(r2, n2);
    });
  }
  rotate(e30) {
    this.useException((t3) => {
      let n2 = U._api._MagickImage_Rotate(this._instance, e30, t3.ptr);
      this._setInstance(n2, t3);
    });
  }
  rotationalBlur(e30, t3 = g.Undefined) {
    this.useException((n2) => {
      let r2 = U._api._MagickImage_RotationalBlur(this._instance, e30, E(t3), n2.ptr);
      this._setInstance(r2, n2);
    });
  }
  sample(e30, t3) {
    let n2;
    if (typeof e30 == "number") n2 = new D(e30, t3);
    else if (e30 instanceof L) {
      let r2 = t3 === void 0 ? e30 : t3;
      n2 = new D(e30.toDouble(), r2.toDouble()), n2.isPercentage = true;
    } else n2 = e30;
    this.useException((e31) => {
      w(n2.toString(), (t4) => {
        let n3 = U._api._MagickImage_Sample(this._instance, t4, e31.ptr);
        this._setInstance(n3, e31);
      });
    });
  }
  scale(e30, t3) {
    let n2 = typeof e30 == "number" ? new D(e30, t3 ?? 0) : e30;
    this.useException((e31) => {
      w(n2.toString(), (t4) => {
        let n3 = U._api._MagickImage_Scale(this._instance, t4, e31.ptr);
        this._setInstance(n3, e31);
      });
    });
  }
  segment(e30 = _.Undefined, t3 = 1, n2 = 1.5) {
    this.useExceptionPointer((r2) => {
      U._api._MagickImage_Segment(this._instance, E(e30), t3, n2, r2);
    });
  }
  selectiveBlur(e30, t3, n2, r2 = g.Undefined) {
    let i2 = typeof n2 == "number" ? n2 : n2._toQuantum();
    this.useException((n3) => {
      let a2 = U._api._MagickImage_SelectiveBlur(this._instance, e30, t3, i2, E(r2), n3.ptr);
      this._setInstance(a2, n3);
    });
  }
  separate(e30, t3) {
    return this.useException((n2) => {
      let r2, i2 = g.Undefined;
      if (typeof e30 == "number" && t3 !== void 0) i2 = e30, r2 = t3;
      else if (typeof e30 == "function") r2 = e30;
      else throw new y("invalid arguments");
      let a2 = U._api._MagickImage_Separate(this._instance, E(i2), n2.ptr);
      return Be._createFromImages(a2, this._settings, (e31) => r2(e31));
    });
  }
  sepiaTone(e30 = new L(80)) {
    this.useException((t3) => {
      let n2 = typeof e30 == "number" ? new L(e30) : e30, r2 = U._api._MagickImage_SepiaTone(this._instance, n2._toQuantum(), t3.ptr);
      this._setInstance(r2, t3);
    });
  }
  setArtifact(e30, t3) {
    let n2;
    n2 = typeof t3 == "string" ? t3 : typeof t3 == "boolean" ? b(t3).toString() : t3.toString(), w(e30, (e31) => {
      w(n2, (t4) => {
        U._api._MagickImage_SetArtifact(this._instance, e31, t4);
      });
    });
  }
  setAttribute(e30, t3) {
    this.useException((n2) => {
      w(e30, (e31) => {
        w(t3, (t4) => {
          U._api._MagickImage_SetAttribute(this._instance, e31, t4, n2.ptr);
        });
      });
    });
  }
  setCompression(e30) {
    U._api._MagickImage_Compression_Set(this._instance, E(e30));
  }
  setProfile(e30, t3) {
    let n2 = typeof e30 == "string" ? e30 : e30.name, r2;
    t3 === void 0 ? typeof e30 != "string" && (r2 = e30.data) : r2 = t3, this.useException((e31) => {
      w(n2, (t4) => {
        ye(r2, (n3) => {
          U._api._MagickImage_SetProfile(this._instance, t4, n3, E(r2.byteLength), e31.ptr);
        });
      });
    });
  }
  setWriteMask(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_SetWriteMask(this._instance, e30._instance, t3);
    });
  }
  shade(e30 = 30, t3 = 30, n2 = g.RGB) {
    this.useException((r2) => {
      let i2 = U._api._MagickImage_Shade(this._instance, e30, t3, 0, E(n2), r2.ptr);
      this._setInstance(i2, r2);
    });
  }
  shadeGrayscale(e30 = 30, t3 = 30, n2 = g.RGB) {
    this.useException((r2) => {
      let i2 = U._api._MagickImage_Shade(this._instance, e30, t3, 1, E(n2), r2.ptr);
      this._setInstance(i2, r2);
    });
  }
  shadow(e30, t3, n2, r2, i2) {
    let a2, o2 = typeof e30 == "number" ? e30 : 5, s2 = this.valueOrDefault(t3, 5), c2 = this.valueOrDefault(n2, 0.5), l2 = this.valueOrDefault(r2, new L(80)), u2 = typeof e30 == "number" ? i2 : e30;
    u2 !== void 0 && (a2 = this.backgroundColor, this.backgroundColor = u2);
    try {
      this.useException((e31) => {
        let t4 = U._api._MagickImage_Shadow(this._instance, E(o2), E(s2), c2, l2.toDouble(), e31.ptr);
        this._setInstance(t4, e31);
      });
    } finally {
      a2 !== void 0 && (this.backgroundColor = a2);
    }
  }
  sharpen(e30 = 0, t3 = 1, n2 = g.Undefined) {
    this.useException((r2) => {
      let i2 = U._api._MagickImage_Sharpen(this._instance, e30, t3, E(n2), r2.ptr);
      this._setInstance(i2, r2);
    });
  }
  shave(e30, t3) {
    this.useException((n2) => {
      let r2 = U._api._MagickImage_Shave(this._instance, E(e30), E(t3), n2.ptr);
      this._setInstance(r2, n2);
    });
  }
  shear(e30, t3) {
    this.useException((n2) => {
      let r2 = U._api._MagickImage_Shear(this._instance, e30, t3, n2.ptr);
      this._setInstance(r2, n2);
    });
  }
  sigmoidalContrast(e30, t3, n2) {
    this.sigmoidalContrastPrivate(true, e30, t3, n2);
  }
  sketch(e30 = 0, t3 = 1, n2 = 0) {
    this.useException((r2) => {
      let i2 = U._api._MagickImage_Sketch(this._instance, e30, t3, n2, r2.ptr);
      this._setInstance(i2, r2);
    });
  }
  solarize(e30 = new L(50)) {
    this.useException((t3) => {
      let n2 = typeof e30 == "number" ? new L(e30) : e30;
      U._api._MagickImage_Solarize(this._instance, n2._toQuantum(), t3.ptr);
    });
  }
  splice(e30, t3) {
    let n2 = this.valueOrDefault(t3, M.Undefined);
    w(e30.toString(), (e31) => {
      this.useException((t4) => {
        let r2 = U._api._MagickImage_Splice(this._instance, e31, E(n2), t4.ptr);
        this._setInstance(r2, t4);
      });
    });
  }
  spread(e30, t3) {
    let n2 = this.interpolate;
    e30 !== void 0 && (n2 = t3 === void 0 ? Je.Undefined : e30);
    let r2 = t3 ?? e30 ?? 3;
    this.useException((e31) => {
      let t4 = U._api._MagickImage_Spread(this._instance, E(n2), r2, e31.ptr);
      this._setInstance(t4, e31);
    });
  }
  statistics(e30) {
    let t3 = this.valueOrDefault(e30, g.All);
    return this.useExceptionPointer((e31) => {
      let n2 = U._api._MagickImage_Statistics(this._instance, E(t3), e31), r2 = Ze._create(this, n2, t3);
      return U._api._Statistics_DisposeList(n2), r2;
    });
  }
  stegano(e30) {
    this.useException((t3) => {
      let n2 = U._api._MagickImage_Stegano(this._instance, e30._instance, t3.ptr);
      this._setInstance(n2, t3);
    });
  }
  stereo(e30) {
    this.useException((t3) => {
      let n2 = U._api._MagickImage_Stereo(this._instance, e30._instance, t3.ptr);
      this._setInstance(n2, t3);
    });
  }
  strip() {
    this.useExceptionPointer((e30) => {
      U._api._MagickImage_Strip(this._instance, e30);
    });
  }
  swirl(e30, t3) {
    let n2 = t3 === void 0 ? this.interpolate : e30, r2 = t3 ?? e30;
    this.useException((e31) => {
      let t4 = U._api._MagickImage_Swirl(this._instance, E(n2), r2, e31.ptr);
      this._setInstance(t4, e31);
    });
  }
  threshold(e30, t3) {
    let n2 = this.valueOrDefault(t3, g.Undefined);
    this.useExceptionPointer((t4) => {
      U._api._MagickImage_Threshold(this._instance, e30._toQuantum(), E(n2), t4);
    });
  }
  thumbnail(e30, t3) {
    let n2 = typeof e30 == "number" ? new D(e30, t3) : e30;
    this.useException((e31) => {
      w(n2.toString(), (t4) => {
        let n3 = U._api._MagickImage_Thumbnail(this._instance, t4, e31.ptr);
        this._setInstance(n3, e31);
      });
    });
  }
  tint(e30, t3) {
    this.useException((n2) => {
      w(e30.toString(), (e31) => {
        t3._use((t4) => {
          let r2 = U._api._MagickImage_Tint(this._instance, e31, t4, n2.ptr);
          this._setInstance(r2, n2);
        });
      });
    });
  }
  transformColorSpace(e30, t3, n2) {
    let r2 = e30, i2, a2 = oe.Quantum;
    t3 !== void 0 && (typeof t3 == "number" ? a2 = t3 : i2 = t3), n2 !== void 0 && (a2 = n2);
    let o2 = this.hasProfile("icc") || this.hasProfile("icm");
    if (i2 === void 0) {
      if (!o2) return false;
      i2 = r2;
    } else {
      if (r2.colorSpace !== this.colorSpace) return false;
      o2 || this.setProfile(r2);
    }
    return a2 === oe.Quantum ? ze.use(this, (e31) => {
      e31.setArtifact("profile:highres-transform", false), this.setProfile(i2);
    }) : this.setProfile(i2), true;
  }
  transparent(e30) {
    e30._use((e31) => {
      this.useExceptionPointer((t3) => {
        U._api._MagickImage_Transparent(this._instance, e31, 0, t3);
      });
    });
  }
  transpose() {
    this.useException((e30) => {
      let t3 = U._api._MagickImage_Transpose(this._instance, e30.ptr);
      this._setInstance(t3, e30);
    });
  }
  transverse() {
    this.useException((e30) => {
      let t3 = U._api._MagickImage_Transverse(this._instance, e30.ptr);
      this._setInstance(t3, e30);
    });
  }
  trim(...e30) {
    if (e30.length > 0) {
      if (e30.length == 1 && e30[0] instanceof L) {
        let t3 = e30[0];
        this.setArtifact("trim:percent-background", t3.toDouble().toString());
      } else {
        let t3 = [...new Set(ke(e30))].join(",");
        this.setArtifact("trim:edges", t3);
      }
    }
    this.useException((e31) => {
      let t3 = U._api._MagickImage_Trim(this._instance, e31.ptr);
      this._setInstance(t3, e31), this.removeArtifact("trim:edges"), this.removeArtifact("trim:percent-background");
    });
  }
  uniqueColors(e30) {
    let n2 = this.useExceptionPointer((e31) => U._api._MagickImage_UniqueColors(this._instance, e31));
    return t2._createFromImage(n2, this._settings._clone())._use(e30);
  }
  unsharpMask(e30, t3, n2, r2, i2 = g.Undefined) {
    let a2 = r2 === void 0 ? 1 : n2 ?? 1, o2 = r2 ?? 0.05, s2 = r2 === void 0 ? n2 ?? g.Undefined : i2;
    this.useException((n3) => {
      let r3 = U._api._MagickImage_UnsharpMask(this._instance, e30, t3, a2, o2, E(s2), n3.ptr);
      this._setInstance(r3, n3);
    });
  }
  vignette(e30, t3, n2, r2) {
    let i2 = this.valueOrDefault(e30, 0), a2 = this.valueOrDefault(t3, 1), o2 = this.valueOrDefault(n2, 0), s2 = this.valueOrDefault(r2, 0);
    this.useException((e31) => {
      let t4 = U._api._MagickImage_Vignette(this._instance, i2, a2, E(o2), E(s2), e31.ptr);
      this._setInstance(t4, e31);
    });
  }
  wave(e30, t3, n2) {
    let r2 = this.valueOrDefault(e30, this.interpolate), i2 = this.valueOrDefault(t3, 25), a2 = this.valueOrDefault(n2, 150);
    this.useException((e31) => {
      let t4 = U._api._MagickImage_Wave(this._instance, E(r2), i2, a2, e31.ptr);
      this._setInstance(t4, e31);
    });
  }
  waveletDenoise(e30, t3 = 0) {
    let n2 = typeof e30 == "number" ? e30 : e30._toQuantum();
    this.useException((e31) => {
      let r2 = U._api._MagickImage_WaveletDenoise(this._instance, n2, t3, e31.ptr);
      this._setInstance(r2, e31);
    });
  }
  whiteThreshold(e30, t3) {
    let n2 = this.valueOrDefault(t3, g.Composite);
    this.useException((t4) => {
      w(e30.toString(), (e31) => {
        U._api._MagickImage_WhiteThreshold(this._instance, e31, E(n2), t4.ptr);
      });
    });
  }
  write(e30, t3) {
    let n2 = U._api._NullPointer, r2 = 0;
    t3 === void 0 ? t3 = e30 : this._settings.format = e30, this.useException((e31) => {
      Te.use((t4) => {
        this._settings._use((i3) => {
          try {
            n2 = U._api._MagickImage_WriteBlob(this._instance, i3._instance, t4.ptr, e31.ptr), r2 = Number(t4.value);
          } catch (e32) {
            throw n2 !== U._api._NullPointer && (n2 = U._api._MagickMemory_Relinquish(n2)), e32;
          }
        });
      });
    });
    let i2 = new ve(n2, r2, t3);
    return A._disposeAfterExecution(i2, i2.func);
  }
  writeToCanvas(e30, t3) {
    e30.width = this.width, e30.height = this.height;
    let n2 = e30.getContext("2d", t3);
    n2 !== null && Ke._map(this, "RGBA", (e31) => {
      let t4 = n2.createImageData(this.width, this.height), r2 = 0;
      for (let n3 = 0; n3 < this.height; n3++) for (let n4 = 0; n4 < this.width; n4++) t4.data[r2++] = U._api.HEAPU8[e31++], t4.data[r2++] = U._api.HEAPU8[e31++], t4.data[r2++] = U._api.HEAPU8[e31++], t4.data[r2++] = U._api.HEAPU8[e31++];
      n2.putImageData(t4, 0, 0);
    });
  }
  static _createFromImage(e30, n2) {
    return new t2(e30, n2);
  }
  _channelOffset(e30) {
    return U._api._MagickImage_HasChannel(this._instance, E(e30)) ? Number(U._api._MagickImage_ChannelOffset(this._instance, E(e30))) : -1;
  }
  static _clone(e30) {
    return j.usePointer((n2) => new t2(U._api._MagickImage_Clone(e30._instance, n2), e30._settings._clone()));
  }
  _getSettings() {
    return this._settings;
  }
  _instanceNotInitialized() {
    throw new y("no image has been read");
  }
  _setInstance(e30, t3) {
    if (super._setInstance(e30, t3) === true || e30 === U._api._NullPointer && this.onProgress !== void 0) return true;
    throw new y("out of memory");
  }
  _use(e30) {
    return A._disposeAfterExecution(this, e30);
  }
  static _create(e30) {
    return t2.create()._use(e30);
  }
  onDispose() {
    this.disposeProgressDelegate();
  }
  contrastPrivate(e30) {
    this.useExceptionPointer((t3) => {
      U._api._MagickImage_Contrast(this._instance, b(e30), t3);
    });
  }
  static createInstance() {
    return j.usePointer((e30) => U._api._MagickImage_Create(U._api._NullPointer, e30));
  }
  disposeProgressDelegate() {
    it.removeProgressDelegate(this), this._progress = void 0;
  }
  floodFillPrivate(e30, n2, r2, i2, a2) {
    let o2 = i2;
    o2 === void 0 && this.getPixels((e31) => {
      let t3 = e31.getColor(n2, r2);
      t3 !== null && (o2 = t3);
    }), typeof e30 == "number" && o2 !== void 0 && (o2.a = e30), this.settings._drawing._use((i3) => {
      e30 instanceof T ? (i3.setFillColor(e30), i3.setFillPattern()) : e30 instanceof t2 && (i3.setFillColor(), i3.setFillPattern(e30)), this.useExceptionPointer((e31) => {
        o2 === void 0 ? U._api._MagickImage_FloodFill(this._instance, i3._instance, E(n2), E(r2), U._api._NullPointer, b(a2), e31) : o2._use((t3) => {
          U._api._MagickImage_FloodFill(this._instance, i3._instance, E(n2), E(r2), t3, b(a2), e31);
        });
      });
    });
  }
  getProfilePrivate(e30) {
    return w(e30, (e31) => {
      let t3 = U._api._MagickImage_GetProfile(this._instance, e31), n2 = R.toArray(t3);
      return n2 === null ? null : n2;
    });
  }
  levelColorsPrivate(e30, t3, n2, r2) {
    let i2 = this.valueOrDefault(r2, g.RGB);
    this.useExceptionPointer((r3) => {
      t3._use((t4) => {
        n2._use((n3) => {
          U._api._MagickImage_LevelColors(this._instance, t4, n3, E(i2), b(e30), r3);
        });
      });
    });
  }
  onSettingsArtifactChanged(e30, t3) {
    t3 === void 0 ? this.removeArtifact(e30) : this.setArtifact(e30, t3);
  }
  opaquePrivate(e30, t3, n2) {
    this.useExceptionPointer((r2) => {
      e30._use((e31) => {
        t3._use((t4) => {
          U._api._MagickImage_Opaque(this._instance, e31, t4, b(n2), r2);
        });
      });
    });
  }
  readOrPing(t3, n2, r2, i2) {
    this.useException((a2) => {
      let o2 = r2 instanceof Ie ? r2 : new Ie(this._settings);
      if (o2._ping = t3, this._settings._ping = t3, o2.frameCount !== void 0 && o2.frameCount > 1) throw new y("The frame count can only be set to 1 when a single image is being read.");
      if (typeof n2 == "string") o2._fileName = n2;
      else if (e(n2)) {
        this.readFromArray(n2, o2, a2);
        return;
      } else o2._fileName = "xc:" + n2.toShortString(), o2.width = typeof r2 == "number" ? r2 : 0, o2.height = typeof i2 == "number" ? i2 : 0;
      o2._use((e30) => {
        let t4 = U._api._MagickImage_ReadFile(e30._instance, a2.ptr);
        this._setInstance(t4, a2);
      });
    });
  }
  readFromArray(e30, t3, n2) {
    t3._use((t4) => {
      ye(e30, (r2) => {
        let i2 = E(e30.byteLength), a2 = U._api._MagickImage_ReadBlob(t4._instance, r2, U._api._NullPointer, i2, n2.ptr);
        this._setInstance(a2, n2);
      });
    });
  }
  sigmoidalContrastPrivate(e30, t3, n2, r2) {
    let i2;
    i2 = n2 === void 0 ? de.max * 0.5 : typeof n2 == "number" ? n2 : n2.multiply(de.max);
    let a2 = E(this.valueOrDefault(r2, g.Undefined));
    this.useExceptionPointer((n3) => {
      U._api._MagickImage_SigmoidalContrast(this._instance, b(e30), t3, i2, a2, n3);
    });
  }
  transparentPrivate(e30, t3) {
    e30._use((e31) => {
      this.useExceptionPointer((n2) => {
        U._api._MagickImage_Transparent(this._instance, e31, b(t3), n2);
      });
    });
  }
  valueOrDefault(e30, t3) {
    return e30 === void 0 ? t3 : e30;
  }
  valueOrComputedDefault(e30, t3) {
    return e30 === void 0 ? t3() : e30;
  }
  useException(e30) {
    return j.use(e30, (e31) => {
      this.onWarning !== void 0 && this.onWarning(new $e(e31));
    });
  }
  useExceptionPointer(e30) {
    return j.usePointer(e30, (e31) => {
      this.onWarning !== void 0 && this.onWarning(new $e(e31));
    });
  }
};
async function B(e30 = {}) {
  var t3 = e30, n2 = !!globalThis.window, r2 = !!globalThis.WorkerGlobalScope;
  globalThis.process?.versions?.node && globalThis.process?.type, globalThis.crypto && globalThis.crypto.getRandomValues || (globalThis.crypto = { getRandomValues: (e31) => {
    for (let t4 = 0; t4 < e31.length; t4++) e31[t4] = Math.random() * 256 | 0;
  } }), t3._CastToSize = (e31) => BigInt(e31), t3._NullPointer = 0n, t3._PointerSize = 8;
  var i2 = "./this.program", a2 = (e31, t4) => {
    throw t4;
  }, o2 = {}.url, s2 = "";
  function c2(e31) {
    return t3.locateFile ? t3.locateFile(e31, s2) : s2 + e31;
  }
  var l2, u2;
  if (n2 || r2) {
    try {
      s2 = new URL(".", o2).href;
    } catch {
    }
    r2 && (u2 = (e31) => {
      var t4 = new XMLHttpRequest();
      return t4.open("GET", e31, false), t4.responseType = "arraybuffer", t4.send(null), new Uint8Array(t4.response);
    }), l2 = async (e31) => {
      if (h2(e31)) return new Promise((t5, n3) => {
        var r3 = new XMLHttpRequest();
        r3.open("GET", e31, true), r3.responseType = "arraybuffer", r3.onload = () => {
          r3.status == 200 || r3.status == 0 && r3.response ? t5(r3.response) : n3(r3.status);
        }, r3.onerror = n3, r3.send(null);
      });
      var t4 = await fetch(e31, { credentials: "same-origin" });
      if (t4.ok) return t4.arrayBuffer();
      throw Error(t4.status + " : " + t4.url);
    };
  }
  var d2 = console.log.bind(console), f2 = console.error.bind(console), p2, m2 = false, h2 = (e31) => e31.startsWith("file://");
  class g2 {
  }
  class ee2 extends g2 {
  }
  class _2 extends g2 {
    constructor(e31) {
      super(), this.excPtr = e31;
    }
  }
  function te2() {
    return ki.buffer;
  }
  function ne2() {
    if (!b2?.buffer?.resizable) {
      var e31 = te2();
      b2 = new Int8Array(e31), W2 = new Int16Array(e31), t3.HEAPU8 = F2 = new Uint8Array(e31), Mt2 = new Uint16Array(e31), z2 = new Int32Array(e31), B2 = new Uint32Array(e31), Pn = new Float32Array(e31), Fn = new Float64Array(e31), V2 = new BigInt64Array(e31), k2 = new BigUint64Array(e31);
    }
  }
  function re2() {
    !t3.noFSInit && !R2.initialized && R2.init(), P2.init(), io._b(), R2.ignorePermissions = false;
  }
  function v2(e31) {
    throw e31 = `Aborted(${e31})`, f2(e31), m2 = true, e31 += ". Build with -sASSERTIONS for more info.", new WebAssembly.RuntimeError(e31);
  }
  var ie2;
  function ae2() {
    return t3.locateFile ? c2("magick.wasm") : new URL("data:text/plain;base64,").href;
  }
  function oe2(e31) {
    if (e31 == ie2 && p2) return new Uint8Array(p2);
    if (u2) return u2(e31);
    throw "both async and sync fetching of the wasm failed";
  }
  async function se2(e31) {
    if (!p2) try {
      var t4 = await l2(e31);
      return new Uint8Array(t4);
    } catch {
    }
    return oe2(e31);
  }
  async function ce2(e31, t4) {
    try {
      var n3 = await se2(e31);
      return await WebAssembly.instantiate(n3, t4);
    } catch (e32) {
      f2(`failed to asynchronously prepare wasm: ${e32}`), v2(e32);
    }
  }
  async function le2(e31, t4, n3) {
    if (!e31 && !h2(t4)) try {
      var r3 = fetch(t4, { credentials: "same-origin" });
      return await WebAssembly.instantiateStreaming(r3, n3);
    } catch (e32) {
      f2(`wasm streaming compile failed: ${e32}`), f2("falling back to ArrayBuffer instantiation");
    }
    return ce2(t4, n3);
  }
  function ue2() {
    return { a: Mi };
  }
  async function y2() {
    function e31(e32) {
      return io = e32.exports, io = no(io), ji(io), ne2(), io;
    }
    function n3(t4) {
      return e31(t4.instance);
    }
    var r3 = ue2(), i3 = t3.instantiateWasm;
    return i3 ? new Promise((t4) => {
      i3(r3, (n4) => t4(e31(n4)));
    }) : (ie2 ?? (ie2 = ae2()), n3(await le2(p2, ie2, r3)));
  }
  class de2 {
    constructor(e31) {
      __publicField(this, "name", "ExitStatus");
      this.message = `Program terminated with exit(${e31})`, this.status = e31;
    }
  }
  var b2, x2 = (e31) => Ci(e31), S2 = () => wi(), fe2 = 9007199254740992, pe2 = -9007199254740992, C2 = (e31) => e31 < pe2 || e31 > fe2 ? NaN : Number(e31), w2 = [], T2 = (e31) => {
    e31 = Number(e31);
    var t4 = w2[e31];
    return t4 || (w2[e31] = t4 = Ai.get(BigInt(e31))), t4;
  };
  function me2(e31, t4) {
    return e31 = C2(e31), T2(e31)(t4);
  }
  var E2 = [], D2 = 0, he2 = function(e31) {
    e31 = C2(e31);
    var t4 = (() => {
      var t5 = new _e2(e31);
      return t5.get_caught() || (t5.set_caught(true), D2--), t5.set_rethrown(false), E2.push(t5), Oi(e31);
    })();
    return BigInt(t4);
  }, O2 = null, ge2 = () => {
    $(0, 0);
    var e31 = E2.pop();
    Ti(e31.excPtr), O2 = null;
  }, k2;
  class _e2 {
    constructor(e31) {
      this.excPtr = e31, this.ptr = e31 - 48;
    }
    set_type(e31) {
      k2[(this.ptr + 8) / 8] = BigInt(e31);
    }
    get_type() {
      return Number(k2[(this.ptr + 8) / 8]);
    }
    set_destructor(e31) {
      k2[(this.ptr + 16) / 8] = BigInt(e31);
    }
    get_destructor() {
      return Number(k2[(this.ptr + 16) / 8]);
    }
    set_caught(e31) {
      e31 = +!!e31, b2[this.ptr + 24] = e31;
    }
    get_caught() {
      return b2[this.ptr + 24] != 0;
    }
    set_rethrown(e31) {
      e31 = +!!e31, b2[this.ptr + 25] = e31;
    }
    get_rethrown() {
      return b2[this.ptr + 25] != 0;
    }
    init(e31, t4) {
      this.set_adjusted_ptr(0), this.set_type(e31), this.set_destructor(t4);
    }
    set_adjusted_ptr(e31) {
      k2[(this.ptr + 32) / 8] = BigInt(e31);
    }
    get_adjusted_ptr() {
      return Number(k2[(this.ptr + 32) / 8]);
    }
  }
  var A2 = (e31) => Si(e31), ve2 = (e31) => {
    var t4 = O2?.excPtr;
    if (!t4) return A2(0), 0;
    var n3 = new _e2(t4);
    n3.set_adjusted_ptr(t4);
    var r3 = n3.get_type();
    if (!r3) return A2(0), t4;
    for (var i3 of e31) {
      if (!i3 || i3 === r3) break;
      var a3 = n3.ptr + 32;
      if (Di(i3, r3, a3)) return A2(i3), t4;
    }
    return A2(r3), t4;
  }, ye2 = () => BigInt(ve2([])), be2 = (e31) => (e31 = C2(e31), BigInt(ve2([e31]))), xe2 = (e31, t4, n3) => (e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), BigInt(ve2([
    e31,
    t4,
    n3
  ]))), Se2 = () => {
    E2.length || v2("no exception to throw");
    var e31 = E2.at(-1), t4 = e31.excPtr;
    throw e31.set_rethrown(true), e31.set_caught(false), D2++, Ei(t4), O2 = new _2(t4), O2;
  };
  function Ce2(e31, t4, n3) {
    throw e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), new _e2(e31).init(t4, n3), Ei(e31), O2 = new _2(e31), D2++, O2;
  }
  var we2 = () => D2;
  function Te2(e31) {
    throw e31 = C2(e31), O2 || (O2 = new _2(e31)), O2;
  }
  var j2 = {
    isAbs: (e31) => e31.charAt(0) === "/",
    splitPath: (e31) => /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e31).slice(1),
    normalizeArray: (e31, t4) => {
      for (var n3 = 0, r3 = e31.length - 1; r3 >= 0; r3--) {
        var i3 = e31[r3];
        i3 === "." ? e31.splice(r3, 1) : i3 === ".." ? (e31.splice(r3, 1), n3++) : n3 && (e31.splice(r3, 1), n3--);
      }
      if (t4) for (; n3; n3--) e31.unshift("..");
      return e31;
    },
    normalize: (e31) => {
      var t4 = j2.isAbs(e31), n3 = e31.slice(-1) === "/";
      return e31 = j2.normalizeArray(e31.split("/").filter((e32) => !!e32), !t4).join("/"), !e31 && !t4 && (e31 = "."), e31 && n3 && (e31 += "/"), (t4 ? "/" : "") + e31;
    },
    dirname: (e31) => {
      var t4 = j2.splitPath(e31), n3 = t4[0], r3 = t4[1];
      return !n3 && !r3 ? "." : (r3 && (r3 = r3.slice(0, -1)), n3 + r3);
    },
    basename: (e31) => e31 && e31.match(/([^\/]+|\/)\/*$/)[1],
    join: (...e31) => j2.normalize(e31.join("/")),
    join2: (e31, t4) => j2.normalize(e31 + "/" + t4)
  }, Ee2 = () => (e31) => (crypto.getRandomValues(e31), 0), De2 = (e31) => (De2 = Ee2())(e31), Oe2 = {
    resolve: (...e31) => {
      for (var t4 = "", n3 = false, r3 = e31.length - 1; r3 >= -1 && !n3; r3--) {
        var i3 = r3 >= 0 ? e31[r3] : R2.cwd();
        if (typeof i3 != "string") throw TypeError("Arguments to path.resolve must be strings");
        if (!i3) return "";
        t4 = i3 + "/" + t4, n3 = j2.isAbs(i3);
      }
      return t4 = j2.normalizeArray(t4.split("/").filter((e32) => !!e32), !n3).join("/"), (n3 ? "/" : "") + t4 || ".";
    },
    relative: (e31, t4) => {
      e31 = Oe2.resolve(e31).slice(1), t4 = Oe2.resolve(t4).slice(1);
      function n3(e32) {
        for (var t5 = 0; t5 < e32.length && e32[t5] === ""; t5++) ;
        for (var n4 = e32.length - 1; n4 >= 0 && e32[n4] === ""; n4--) ;
        return t5 > n4 ? [] : e32.slice(t5, n4 - t5 + 1);
      }
      for (var r3 = n3(e31.split("/")), i3 = n3(t4.split("/")), a3 = Math.min(r3.length, i3.length), o3 = a3, s3 = 0; s3 < a3; s3++) if (r3[s3] !== i3[s3]) {
        o3 = s3;
        break;
      }
      for (var c3 = [], s3 = o3; s3 < r3.length; s3++) c3.push("..");
      return c3 = c3.concat(i3.slice(o3)), c3.join("/");
    }
  }, M2 = globalThis.TextDecoder && new TextDecoder(), ke2 = (e31, t4, n3, r3) => {
    var i3 = t4 + n3;
    if (r3) return i3;
    for (; e31[t4] && !(t4 >= i3); ) ++t4;
    return t4;
  }, Ae2 = (e31, t4 = 0, n3, r3) => {
    var i3 = ke2(e31, t4, n3, r3);
    if (i3 - t4 > 16 && e31.buffer && M2) return M2.decode(e31.subarray(t4, i3));
    for (var a3 = ""; t4 < i3; ) {
      var o3 = e31[t4++];
      if (!(o3 & 128)) a3 += String.fromCharCode(o3);
      else {
        var s3 = e31[t4++] & 63;
        if ((o3 & 224) == 192) a3 += String.fromCharCode((o3 & 31) << 6 | s3);
        else {
          var c3 = e31[t4++] & 63;
          if (o3 = (o3 & 240) == 224 ? (o3 & 15) << 12 | s3 << 6 | c3 : (o3 & 7) << 18 | s3 << 12 | c3 << 6 | e31[t4++] & 63, o3 < 65536) a3 += String.fromCharCode(o3);
          else {
            var l3 = o3 - 65536;
            a3 += String.fromCharCode(55296 | l3 >> 10, 56320 | l3 & 1023);
          }
        }
      }
    }
    return a3;
  }, je2 = [], N2 = (e31) => {
    for (var t4 = 0, n3 = 0; n3 < e31.length; ++n3) {
      var r3 = e31.charCodeAt(n3);
      r3 <= 127 ? t4++ : r3 <= 2047 ? t4 += 2 : r3 >= 55296 && r3 <= 57343 ? (t4 += 4, ++n3) : t4 += 3;
    }
    return t4;
  }, Me2 = (e31, t4, n3, r3) => {
    if (!(r3 > 0)) return 0;
    for (var i3 = n3, a3 = n3 + r3 - 1, o3 = 0; o3 < e31.length; ++o3) {
      var s3 = e31.codePointAt(o3);
      if (s3 <= 127) {
        if (n3 >= a3) break;
        t4[n3++] = s3;
      } else if (s3 <= 2047) {
        if (n3 + 1 >= a3) break;
        t4[n3++] = 192 | s3 >> 6, t4[n3++] = 128 | s3 & 63;
      } else if (s3 <= 65535) {
        if (n3 + 2 >= a3) break;
        t4[n3++] = 224 | s3 >> 12, t4[n3++] = 128 | s3 >> 6 & 63, t4[n3++] = 128 | s3 & 63;
      } else {
        if (n3 + 3 >= a3) break;
        t4[n3++] = 240 | s3 >> 18, t4[n3++] = 128 | s3 >> 12 & 63, t4[n3++] = 128 | s3 >> 6 & 63, t4[n3++] = 128 | s3 & 63, o3++;
      }
    }
    return t4[n3] = 0, n3 - i3;
  }, Ne2 = (e31, t4, n3) => {
    var r3 = n3 > 0 ? n3 : N2(e31) + 1, i3 = Array(r3), a3 = Me2(e31, i3, 0, i3.length);
    return t4 && (i3.length = a3), i3;
  }, Pe2 = () => {
    if (!je2.length) {
      var e31 = null;
      if (globalThis.window?.prompt && (e31 = window.prompt("Input: "), e31 !== null && (e31 += "\n")), !e31) return null;
      je2 = Ne2(e31, true);
    }
    return je2.shift();
  }, P2 = {
    ttys: [],
    init() {
    },
    shutdown() {
    },
    register(e31, t4) {
      P2.ttys[e31] = {
        input: [],
        output: [],
        ops: t4
      }, R2.registerDevice(e31, P2.stream_ops);
    },
    stream_ops: {
      open(e31) {
        var t4 = P2.ttys[e31.node.rdev];
        if (!t4) throw new R2.ErrnoError(43);
        e31.tty = t4, e31.seekable = false;
      },
      close(e31) {
        e31.tty.ops.fsync(e31.tty);
      },
      fsync(e31) {
        e31.tty.ops.fsync(e31.tty);
      },
      read(e31, t4, n3, r3, i3) {
        if (!e31.tty || !e31.tty.ops.get_char) throw new R2.ErrnoError(60);
        for (var a3 = 0, o3 = 0; o3 < r3; o3++) {
          var s3;
          try {
            s3 = e31.tty.ops.get_char(e31.tty);
          } catch {
            throw new R2.ErrnoError(29);
          }
          if (s3 === void 0 && !a3) throw new R2.ErrnoError(6);
          if (s3 == null) break;
          a3++, t4[n3 + o3] = s3;
        }
        return a3 && (e31.node.atime = Date.now()), a3;
      },
      write(e31, t4, n3, r3, i3) {
        if (!e31.tty || !e31.tty.ops.put_char) throw new R2.ErrnoError(60);
        try {
          for (var a3 = 0; a3 < r3; a3++) e31.tty.ops.put_char(e31.tty, t4[n3 + a3]);
        } catch {
          throw new R2.ErrnoError(29);
        }
        return r3 && (e31.node.mtime = e31.node.ctime = Date.now()), a3;
      }
    },
    default_tty_ops: {
      get_char(e31) {
        return Pe2();
      },
      put_char(e31, t4) {
        t4 === null || t4 === 10 ? (d2(Ae2(e31.output)), e31.output = []) : t4 != 0 && e31.output.push(t4);
      },
      fsync(e31) {
        e31.output?.length > 0 && (d2(Ae2(e31.output)), e31.output = []);
      },
      ioctl_tcgets(e31) {
        return {
          c_iflag: 25856,
          c_oflag: 5,
          c_cflag: 191,
          c_lflag: 35387,
          c_cc: [
            3,
            28,
            127,
            21,
            4,
            0,
            1,
            0,
            17,
            19,
            26,
            0,
            18,
            15,
            23,
            22,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        };
      },
      ioctl_tcsets(e31, t4, n3) {
        return 0;
      },
      ioctl_tiocgwinsz(e31) {
        return [24, 80];
      }
    },
    default_tty1_ops: {
      put_char(e31, t4) {
        t4 === null || t4 === 10 ? (f2(Ae2(e31.output)), e31.output = []) : t4 != 0 && e31.output.push(t4);
      },
      fsync(e31) {
        e31.output?.length > 0 && (f2(Ae2(e31.output)), e31.output = []);
      }
    }
  }, F2, Fe2 = (e31, t4) => F2.fill(0, e31, e31 + t4), Ie2 = (e31, t4) => Math.ceil(e31 / t4) * t4, Le2 = (e31) => {
    e31 = Ie2(e31, 65536);
    var t4 = xi(65536, e31);
    return t4 && Fe2(t4, e31), t4;
  }, I2 = {
    ops_table: null,
    mount(e31) {
      return I2.createNode(null, "/", 16895, 0);
    },
    createNode(e31, t4, n3, r3) {
      if (R2.isBlkdev(n3) || R2.isFIFO(n3)) throw new R2.ErrnoError(63);
      I2.ops_table || (I2.ops_table = {
        dir: {
          node: {
            getattr: I2.node_ops.getattr,
            setattr: I2.node_ops.setattr,
            lookup: I2.node_ops.lookup,
            mknod: I2.node_ops.mknod,
            rename: I2.node_ops.rename,
            unlink: I2.node_ops.unlink,
            rmdir: I2.node_ops.rmdir,
            readdir: I2.node_ops.readdir,
            symlink: I2.node_ops.symlink
          },
          stream: { llseek: I2.stream_ops.llseek }
        },
        file: {
          node: {
            getattr: I2.node_ops.getattr,
            setattr: I2.node_ops.setattr
          },
          stream: {
            llseek: I2.stream_ops.llseek,
            read: I2.stream_ops.read,
            write: I2.stream_ops.write,
            mmap: I2.stream_ops.mmap,
            msync: I2.stream_ops.msync
          }
        },
        link: {
          node: {
            getattr: I2.node_ops.getattr,
            setattr: I2.node_ops.setattr,
            readlink: I2.node_ops.readlink
          },
          stream: {}
        },
        chrdev: {
          node: {
            getattr: I2.node_ops.getattr,
            setattr: I2.node_ops.setattr
          },
          stream: R2.chrdev_stream_ops
        }
      });
      var i3 = R2.createNode(e31, t4, n3, r3);
      return R2.isDir(i3.mode) ? (i3.node_ops = I2.ops_table.dir.node, i3.stream_ops = I2.ops_table.dir.stream, i3.contents = {}) : R2.isFile(i3.mode) ? (i3.node_ops = I2.ops_table.file.node, i3.stream_ops = I2.ops_table.file.stream, i3.usedBytes = 0, i3.contents = I2.emptyFileContents ?? (I2.emptyFileContents = /* @__PURE__ */ new Uint8Array())) : R2.isLink(i3.mode) ? (i3.node_ops = I2.ops_table.link.node, i3.stream_ops = I2.ops_table.link.stream) : R2.isChrdev(i3.mode) && (i3.node_ops = I2.ops_table.chrdev.node, i3.stream_ops = I2.ops_table.chrdev.stream), i3.atime = i3.mtime = i3.ctime = Date.now(), e31 && (e31.contents[t4] = i3, e31.atime = e31.mtime = e31.ctime = i3.atime), i3;
    },
    getFileDataAsTypedArray(e31) {
      return e31.contents.subarray(0, e31.usedBytes);
    },
    expandFileStorage(e31, t4) {
      var n3 = e31.contents.length;
      if (!(n3 >= t4)) {
        t4 = Math.max(t4, n3 * (n3 < 1048576 ? 2 : 1.125) >>> 0), n3 && (t4 = Math.max(t4, 256));
        var r3 = I2.getFileDataAsTypedArray(e31);
        e31.contents = new Uint8Array(t4), e31.contents.set(r3);
      }
    },
    resizeFileStorage(e31, t4) {
      if (e31.usedBytes != t4) {
        var n3 = e31.contents;
        e31.contents = new Uint8Array(t4), e31.contents.set(n3.subarray(0, Math.min(t4, e31.usedBytes))), e31.usedBytes = t4;
      }
    },
    node_ops: {
      getattr(e31) {
        var t4 = {};
        return t4.dev = R2.isChrdev(e31.mode) ? e31.id : 1, t4.ino = e31.id, t4.mode = e31.mode, t4.nlink = 1, t4.uid = 0, t4.gid = 0, t4.rdev = e31.rdev, t4.size = R2.isDir(e31.mode) ? 4096 : R2.isFile(e31.mode) ? e31.usedBytes : R2.isLink(e31.mode) ? e31.link.length : 0, t4.atime = new Date(e31.atime), t4.mtime = new Date(e31.mtime), t4.ctime = new Date(e31.ctime), t4.blksize = 4096, t4.blocks = Math.ceil(t4.size / t4.blksize), t4;
      },
      setattr(e31, t4) {
        for (let n3 of [
          "mode",
          "atime",
          "mtime",
          "ctime"
        ]) t4[n3] != null && (e31[n3] = t4[n3]);
        t4.size !== void 0 && I2.resizeFileStorage(e31, t4.size);
      },
      lookup(e31, t4) {
        throw I2.doesNotExistError || (I2.doesNotExistError = new R2.ErrnoError(44), I2.doesNotExistError.stack = "<generic error, no stack>"), I2.doesNotExistError;
      },
      mknod(e31, t4, n3, r3) {
        return I2.createNode(e31, t4, n3, r3);
      },
      rename(e31, t4, n3) {
        var r3;
        try {
          r3 = R2.lookupNode(t4, n3);
        } catch {
        }
        if (r3) {
          if (R2.isDir(e31.mode)) for (var i3 in r3.contents) throw new R2.ErrnoError(55);
          R2.hashRemoveNode(r3);
        }
        delete e31.parent.contents[e31.name], t4.contents[n3] = e31, e31.name = n3, t4.ctime = t4.mtime = e31.parent.ctime = e31.parent.mtime = Date.now();
      },
      unlink(e31, t4) {
        delete e31.contents[t4], e31.ctime = e31.mtime = Date.now();
      },
      rmdir(e31, t4) {
        for (var n3 in R2.lookupNode(e31, t4).contents) throw new R2.ErrnoError(55);
        delete e31.contents[t4], e31.ctime = e31.mtime = Date.now();
      },
      readdir(e31) {
        return [
          ".",
          "..",
          ...Object.keys(e31.contents)
        ];
      },
      symlink(e31, t4, n3) {
        var r3 = I2.createNode(e31, t4, 41471, 0);
        return r3.link = n3, r3;
      },
      readlink(e31) {
        if (!R2.isLink(e31.mode)) throw new R2.ErrnoError(28);
        return e31.link;
      }
    },
    stream_ops: {
      read(e31, t4, n3, r3, i3) {
        var a3 = e31.node.contents;
        if (i3 >= e31.node.usedBytes) return 0;
        var o3 = Math.min(e31.node.usedBytes - i3, r3);
        return t4.set(a3.subarray(i3, i3 + o3), n3), o3;
      },
      write(e31, t4, n3, r3, i3, a3) {
        if (t4.buffer === b2.buffer && (a3 = false), !r3) return 0;
        var o3 = e31.node;
        return o3.mtime = o3.ctime = Date.now(), a3 ? (o3.contents = t4.subarray(n3, n3 + r3), o3.usedBytes = r3) : !o3.usedBytes && !i3 ? (o3.contents = t4.slice(n3, n3 + r3), o3.usedBytes = r3) : (I2.expandFileStorage(o3, i3 + r3), o3.contents.set(t4.subarray(n3, n3 + r3), i3), o3.usedBytes = Math.max(o3.usedBytes, i3 + r3)), r3;
      },
      llseek(e31, t4, n3) {
        var r3 = t4;
        if (n3 === 1 ? r3 += e31.position : n3 === 2 && R2.isFile(e31.node.mode) && (r3 += e31.node.usedBytes), r3 < 0) throw new R2.ErrnoError(28);
        return r3;
      },
      mmap(e31, t4, n3, r3, i3) {
        if (!R2.isFile(e31.node.mode)) throw new R2.ErrnoError(43);
        var a3, o3, s3 = e31.node.contents;
        if (!(i3 & 2) && s3.buffer === b2.buffer) o3 = false, a3 = s3.byteOffset;
        else {
          if (o3 = true, a3 = Le2(t4), !a3) throw new R2.ErrnoError(48);
          s3 && ((n3 > 0 || n3 + t4 < s3.length) && (s3 = s3.subarray ? s3.subarray(n3, n3 + t4) : Array.prototype.slice.call(s3, n3, n3 + t4)), b2.set(s3, a3));
        }
        return {
          ptr: a3,
          allocated: o3
        };
      },
      msync(e31, t4, n3, r3, i3) {
        return I2.stream_ops.write(e31, t4, 0, r3, n3, false), 0;
      }
    }
  }, Re2 = (e31) => {
    if (typeof e31 != "string") return e31;
    var t4 = {
      r: 0,
      "r+": 2,
      w: 577,
      "w+": 578,
      a: 1089,
      "a+": 1090
    }[e31];
    if (t4 === void 0) throw Error(`Unknown file open mode: ${e31}`);
    return t4;
  }, ze2 = (e31) => (typeof e31 == "string" && (e31 = Ne2(e31, true)), e31.subarray || (e31 = new Uint8Array(e31)), e31), Be2 = (e31, t4) => {
    var n3 = 0;
    return e31 && (n3 |= 365), t4 && (n3 |= 146), n3;
  }, L2 = async (e31) => {
    var t4 = await l2(e31);
    return new Uint8Array(t4);
  }, Ve2 = (...e31) => R2.createDataFile(...e31), He2 = (e31) => e31, Ue2 = null, We2 = async () => Ue2, Ge2 = 0, Ke2 = null, qe2 = (e31) => {
    Ge2--, Ge2 || Ke2();
  }, Je2 = (e31) => {
    Ge2 || (Ue2 = new Promise((e32) => Ke2 = e32)), Ge2++;
  }, Ye2 = [], Xe2 = async (e31, t4) => {
    typeof Browser < "u" && Browser.init();
    for (var n3 of Ye2) if (n3.canHandle(t4)) return n3.handle(e31, t4);
    return e31;
  }, Ze2 = async (e31, t4, n3, r3, i3, a3, o3, s3) => {
    var c3 = t4 ? Oe2.resolve(j2.join2(e31, t4)) : e31, l3 = He2(`cp ${c3}`);
    Je2(l3);
    try {
      var u3 = n3;
      typeof n3 == "string" && (u3 = await L2(n3)), u3 = await Xe2(u3, c3), s3?.(), a3 || Ve2(e31, t4, u3, r3, i3, o3);
    } finally {
      qe2(l3);
    }
  }, Qe2 = (e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) => {
    Ze2(e31, t4, n3, r3, i3, s3, c3, l3).then(a3).catch(o3);
  }, R2 = {
    root: null,
    mounts: [],
    devices: {},
    streams: [],
    nextInode: 1,
    nameTable: null,
    currentPath: "/",
    initialized: false,
    ignorePermissions: true,
    filesystems: null,
    syncFSRequests: 0,
    ErrnoError: class {
      constructor(e31) {
        __publicField(this, "name", "ErrnoError");
        this.errno = e31;
      }
    },
    FSStream: class {
      constructor() {
        __publicField(this, "shared", {});
      }
      get object() {
        return this.node;
      }
      set object(e31) {
        this.node = e31;
      }
      get isRead() {
        return (this.flags & 2097155) != 1;
      }
      get isWrite() {
        return !!(this.flags & 2097155);
      }
      get isAppend() {
        return this.flags & 1024;
      }
      get flags() {
        return this.shared.flags;
      }
      set flags(e31) {
        this.shared.flags = e31;
      }
      get position() {
        return this.shared.position;
      }
      set position(e31) {
        this.shared.position = e31;
      }
    },
    FSNode: class {
      constructor(e31, t4, n3, r3) {
        __publicField(this, "node_ops", {});
        __publicField(this, "stream_ops", {});
        __publicField(this, "readMode", 365);
        __publicField(this, "writeMode", 146);
        __publicField(this, "mounted", null);
        e31 || (e31 = this), this.parent = e31, this.mount = e31.mount, this.id = R2.nextInode++, this.name = t4, this.mode = n3, this.rdev = r3, this.atime = this.mtime = this.ctime = Date.now();
      }
      get read() {
        return (this.mode & this.readMode) === this.readMode;
      }
      set read(e31) {
        e31 ? this.mode |= this.readMode : this.mode &= ~this.readMode;
      }
      get write() {
        return (this.mode & this.writeMode) === this.writeMode;
      }
      set write(e31) {
        e31 ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
      }
      get isFolder() {
        return R2.isDir(this.mode);
      }
      get isDevice() {
        return R2.isChrdev(this.mode);
      }
      addListener(e31, t4 = false) {
        var n3 = {
          cb: e31,
          exclusive: t4
        }, r3 = this.listeners ?? (this.listeners = /* @__PURE__ */ new Set());
        return r3.add(n3), {
          listeners: r3,
          entry: n3
        };
      }
      notifyListeners(e31) {
        if (this.listeners) {
          var t4;
          for (var n3 of this.listeners) n3.exclusive ? (t4 || (t4 = [])).push(n3) : n3.cb(e31);
          if (t4) {
            var r3 = (this.exclTurn || 0) % t4.length;
            this.exclTurn = r3 + 1, t4[r3].cb(e31);
          }
        }
      }
    },
    lookupPath(e31, t4 = {}) {
      if (!e31) throw new R2.ErrnoError(44);
      t4.follow_mount ?? (t4.follow_mount = true), j2.isAbs(e31) || (e31 = R2.cwd() + "/" + e31);
      linkloop: for (var n3 = 0; n3 < 40; n3++) {
        for (var r3 = e31.split("/").filter((e32) => !!e32), i3 = R2.root, a3 = "/", o3 = 0; o3 < r3.length; o3++) {
          var s3 = o3 === r3.length - 1;
          if (s3 && t4.parent) break;
          if (r3[o3] !== ".") {
            if (r3[o3] === "..") {
              if (a3 = j2.dirname(a3), R2.isRoot(i3)) {
                e31 = a3 + "/" + r3.slice(o3 + 1).join("/"), n3--;
                continue linkloop;
              }
              i3 = i3.parent;
            } else {
              a3 = j2.join2(a3, r3[o3]);
              try {
                i3 = R2.lookupNode(i3, r3[o3]);
              } catch (e32) {
                if (e32?.errno === 44 && s3 && t4.noent_okay) return { path: a3 };
                throw e32;
              }
              if (R2.isMountpoint(i3) && (!s3 || t4.follow_mount) && (i3 = i3.mounted.root), R2.isLink(i3.mode) && (!s3 || t4.follow)) {
                if (!i3.node_ops.readlink) throw new R2.ErrnoError(52);
                var c3 = i3.node_ops.readlink(i3);
                j2.isAbs(c3) || (c3 = j2.dirname(a3) + "/" + c3), e31 = c3 + "/" + r3.slice(o3 + 1).join("/");
                continue linkloop;
              }
            }
          }
        }
        return {
          path: a3,
          node: i3
        };
      }
      throw new R2.ErrnoError(32);
    },
    getPath(e31) {
      for (var t4; ; ) {
        if (R2.isRoot(e31)) {
          var n3 = e31.mount.mountpoint;
          return t4 ? n3[n3.length - 1] === "/" ? n3 + t4 : `${n3}/${t4}` : n3;
        }
        t4 = t4 ? `${e31.name}/${t4}` : e31.name, e31 = e31.parent;
      }
    },
    hashName(e31, t4) {
      for (var n3 = 0, r3 = 0; r3 < t4.length; r3++) n3 = (n3 << 5) - n3 + t4.charCodeAt(r3) | 0;
      return (e31 + n3 >>> 0) % R2.nameTable.length;
    },
    hashAddNode(e31) {
      var t4 = R2.hashName(e31.parent.id, e31.name);
      e31.name_next = R2.nameTable[t4], R2.nameTable[t4] = e31;
    },
    hashRemoveNode(e31) {
      var t4 = R2.hashName(e31.parent.id, e31.name);
      if (R2.nameTable[t4] === e31) R2.nameTable[t4] = e31.name_next;
      else for (var n3 = R2.nameTable[t4]; n3; ) {
        if (n3.name_next === e31) {
          n3.name_next = e31.name_next;
          break;
        }
        n3 = n3.name_next;
      }
    },
    lookupNode(e31, t4) {
      var n3 = R2.mayLookup(e31);
      if (n3) throw new R2.ErrnoError(n3);
      for (var r3 = R2.hashName(e31.id, t4), i3 = R2.nameTable[r3]; i3; i3 = i3.name_next) {
        var a3 = i3.name;
        if (i3.parent.id === e31.id && a3 === t4) return i3;
      }
      return R2.lookup(e31, t4);
    },
    createNode(e31, t4, n3, r3) {
      var i3 = new R2.FSNode(e31, t4, n3, r3);
      return R2.hashAddNode(i3), i3;
    },
    destroyNode(e31) {
      R2.hashRemoveNode(e31);
    },
    isRoot(e31) {
      return e31 === e31.parent;
    },
    isMountpoint(e31) {
      return !!e31.mounted;
    },
    isFile(e31) {
      return (e31 & 61440) == 32768;
    },
    isDir(e31) {
      return (e31 & 61440) == 16384;
    },
    isLink(e31) {
      return (e31 & 61440) == 40960;
    },
    isChrdev(e31) {
      return (e31 & 61440) == 8192;
    },
    isBlkdev(e31) {
      return (e31 & 61440) == 24576;
    },
    isFIFO(e31) {
      return (e31 & 61440) == 4096;
    },
    isSocket(e31) {
      return (e31 & 49152) == 49152;
    },
    flagsToPermissionString(e31) {
      var t4 = [
        "r",
        "w",
        "rw"
      ][e31 & 3];
      return e31 & 512 && (t4 += "w"), t4;
    },
    nodePermissions(e31, t4) {
      return R2.ignorePermissions ? 0 : t4.includes("r") && !(e31.mode & 292) || t4.includes("w") && !(e31.mode & 146) || t4.includes("x") && !(e31.mode & 73) ? 2 : 0;
    },
    mayLookup(e31) {
      return R2.isDir(e31.mode) ? R2.nodePermissions(e31, "x") || (e31.node_ops.lookup ? 0 : 2) : 54;
    },
    mayCreate(e31, t4) {
      if (!R2.isDir(e31.mode)) return 54;
      try {
        return R2.lookupNode(e31, t4), 20;
      } catch {
      }
      return R2.nodePermissions(e31, "wx");
    },
    mayDelete(e31, t4, n3) {
      var r3;
      try {
        r3 = R2.lookupNode(e31, t4);
      } catch (e32) {
        return e32.errno;
      }
      var i3 = R2.nodePermissions(e31, "wx");
      if (i3) return i3;
      if (n3) {
        if (!R2.isDir(r3.mode)) return 54;
        if (R2.isRoot(r3) || R2.getPath(r3) === R2.cwd()) return 10;
      } else if (R2.isDir(r3.mode)) return 31;
      return 0;
    },
    mayOpen(e31, t4) {
      if (!e31) return 44;
      if (R2.isLink(e31.mode)) return 32;
      var n3 = R2.flagsToPermissionString(t4);
      return R2.isDir(e31.mode) && (n3 !== "r" || t4 & 576) ? 31 : R2.nodePermissions(e31, n3);
    },
    checkOpExists(e31, t4) {
      if (!e31) throw new R2.ErrnoError(t4);
      return e31;
    },
    MAX_OPEN_FDS: 4096,
    nextfd() {
      for (var e31 = 0; e31 <= R2.MAX_OPEN_FDS; e31++) if (!R2.streams[e31]) return e31;
      throw new R2.ErrnoError(33);
    },
    getStreamChecked(e31) {
      var t4 = R2.getStream(e31);
      if (!t4) throw new R2.ErrnoError(8);
      return t4;
    },
    getStream: (e31) => R2.streams[e31],
    createStream(e31, t4 = -1) {
      return e31 = Object.assign(new R2.FSStream(), e31), t4 == -1 && (t4 = R2.nextfd()), e31.fd = t4, R2.streams[t4] = e31, e31;
    },
    closeStream(e31) {
      R2.streams[e31] = null;
    },
    dupStream(e31, t4 = -1) {
      var n3 = R2.createStream(e31, t4);
      return n3.stream_ops?.dup?.(n3), n3;
    },
    doSetAttr(e31, t4, n3) {
      var r3 = e31?.stream_ops.setattr, i3 = r3 ? e31 : t4;
      r3 ?? (r3 = t4.node_ops.setattr), R2.checkOpExists(r3, 63);
      try {
        r3(i3, n3);
      } catch (e32) {
        throw e32 instanceof RangeError ? new R2.ErrnoError(22) : e32;
      }
    },
    chrdev_stream_ops: {
      open(e31) {
        e31.stream_ops = R2.getDevice(e31.node.rdev).stream_ops, e31.stream_ops.open?.(e31);
      },
      llseek() {
        throw new R2.ErrnoError(70);
      }
    },
    major: (e31) => e31 >> 8,
    minor: (e31) => e31 & 255,
    makedev: (e31, t4) => e31 << 8 | t4,
    registerDevice(e31, t4) {
      R2.devices[e31] = { stream_ops: t4 };
    },
    getDevice: (e31) => R2.devices[e31],
    getMounts(e31) {
      for (var t4 = [], n3 = [e31]; n3.length; ) {
        var r3 = n3.pop();
        t4.push(r3), n3.push(...r3.mounts);
      }
      return t4;
    },
    syncfs(e31, t4) {
      typeof e31 == "function" && (t4 = e31, e31 = false), R2.syncFSRequests++, R2.syncFSRequests > 1 && f2(`warning: ${R2.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
      var n3 = R2.getMounts(R2.root.mount), r3 = 0;
      function i3(e32) {
        return R2.syncFSRequests--, t4(e32);
      }
      function a3(e32) {
        if (e32) return a3.errored ? void 0 : (a3.errored = true, i3(e32));
        ++r3 >= n3.length && i3(null);
      }
      for (var o3 of n3) o3.type.syncfs ? o3.type.syncfs(o3, e31, a3) : a3(null);
    },
    mount(e31, t4, n3) {
      var r3 = n3 === "/", i3 = !n3, a3;
      if (r3 && R2.root) throw new R2.ErrnoError(10);
      if (!r3 && !i3) {
        var o3 = R2.lookupPath(n3, { follow_mount: false });
        if (n3 = o3.path, a3 = o3.node, R2.isMountpoint(a3)) throw new R2.ErrnoError(10);
        if (!R2.isDir(a3.mode)) throw new R2.ErrnoError(54);
      }
      var s3 = {
        type: e31,
        opts: t4,
        mountpoint: n3,
        mounts: []
      }, c3 = e31.mount(s3);
      return c3.mount = s3, s3.root = c3, r3 ? R2.root = c3 : a3 && (a3.mounted = s3, a3.mount && a3.mount.mounts.push(s3)), c3;
    },
    unmount(e31) {
      var t4 = R2.lookupPath(e31, { follow_mount: false });
      if (!R2.isMountpoint(t4.node)) throw new R2.ErrnoError(28);
      var n3 = t4.node, r3 = n3.mounted, i3 = R2.getMounts(r3);
      for (var [a3, o3] of Object.entries(R2.nameTable)) for (; o3; ) {
        var s3 = o3.name_next;
        i3.includes(o3.mount) && R2.destroyNode(o3), o3 = s3;
      }
      n3.mounted = null;
      var c3 = n3.mount.mounts.indexOf(r3);
      n3.mount.mounts.splice(c3, 1);
    },
    lookup(e31, t4) {
      return e31.node_ops.lookup(e31, t4);
    },
    mknod(e31, t4, n3) {
      var r3 = R2.lookupPath(e31, { parent: true }).node, i3 = j2.basename(e31);
      if (!i3) throw new R2.ErrnoError(28);
      if (i3 === "." || i3 === "..") throw new R2.ErrnoError(20);
      var a3 = R2.mayCreate(r3, i3);
      if (a3) throw new R2.ErrnoError(a3);
      if (!r3.node_ops.mknod) throw new R2.ErrnoError(63);
      return r3.node_ops.mknod(r3, i3, t4, n3);
    },
    statfs(e31) {
      return R2.statfsNode(R2.lookupPath(e31, { follow: true }).node);
    },
    statfsStream(e31) {
      return R2.statfsNode(e31.node);
    },
    statfsNode(e31) {
      var t4 = {
        bsize: 4096,
        frsize: 4096,
        blocks: 1e6,
        bfree: 5e5,
        bavail: 5e5,
        files: R2.nextInode,
        ffree: R2.nextInode - 1,
        fsid: 42,
        flags: 2,
        namelen: 255
      };
      return e31.node_ops.statfs && Object.assign(t4, e31.node_ops.statfs(e31.mount.opts.root)), t4;
    },
    create(e31, t4 = 438) {
      return t4 &= 4095, t4 |= 32768, R2.mknod(e31, t4, 0);
    },
    mkdir(e31, t4 = 511) {
      return t4 &= 1023, t4 |= 16384, R2.mknod(e31, t4, 0);
    },
    mkdirTree(e31, t4) {
      var n3 = e31.split("/"), r3 = "";
      for (var i3 of n3) if (i3) {
        (r3 || j2.isAbs(e31)) && (r3 += "/"), r3 += i3;
        try {
          R2.mkdir(r3, t4);
        } catch (e32) {
          if (e32.errno != 20) throw e32;
        }
      }
    },
    mkdev(e31, t4, n3) {
      return n3 === void 0 && (n3 = t4, t4 = 438), t4 |= 8192, R2.mknod(e31, t4, n3);
    },
    symlink(e31, t4) {
      if (!Oe2.resolve(e31)) throw new R2.ErrnoError(44);
      var n3 = R2.lookupPath(t4, { parent: true }).node;
      if (!n3) throw new R2.ErrnoError(44);
      var r3 = j2.basename(t4), i3 = R2.mayCreate(n3, r3);
      if (i3) throw new R2.ErrnoError(i3);
      if (!n3.node_ops.symlink) throw new R2.ErrnoError(63);
      return n3.node_ops.symlink(n3, r3, e31);
    },
    link(e31, t4, n3) {
      var r3 = R2.lookupPath(t4, { parent: true }).node;
      if (!r3) throw new R2.ErrnoError(44);
      var i3 = j2.basename(t4), a3 = R2.mayCreate(r3, i3);
      if (a3) throw new R2.ErrnoError(a3);
      if (!r3.node_ops.link) throw new R2.ErrnoError(34);
      return r3.node_ops.link(r3, i3, e31, n3);
    },
    rename(e31, t4) {
      var n3 = j2.dirname(e31), r3 = j2.dirname(t4), i3 = j2.basename(e31), a3 = j2.basename(t4), o3 = R2.lookupPath(e31, { parent: true }), s3 = o3.node, c3;
      if (o3 = R2.lookupPath(t4, { parent: true }), c3 = o3.node, !s3 || !c3) throw new R2.ErrnoError(44);
      if (s3.mount !== c3.mount) throw new R2.ErrnoError(75);
      var l3 = R2.lookupNode(s3, i3), u3 = Oe2.relative(e31, r3);
      if (u3.charAt(0) !== ".") throw new R2.ErrnoError(28);
      if (u3 = Oe2.relative(t4, n3), u3.charAt(0) !== ".") throw new R2.ErrnoError(55);
      var d3;
      try {
        d3 = R2.lookupNode(c3, a3);
      } catch {
      }
      if (l3 !== d3) {
        var f3 = R2.isDir(l3.mode), p3 = R2.mayDelete(s3, i3, f3);
        if (p3 || (p3 = d3 ? R2.mayDelete(c3, a3, f3) : R2.mayCreate(c3, a3), p3)) throw new R2.ErrnoError(p3);
        if (!s3.node_ops.rename) throw new R2.ErrnoError(63);
        if (R2.isMountpoint(l3) || d3 && R2.isMountpoint(d3)) throw new R2.ErrnoError(10);
        if (c3 !== s3 && (p3 = R2.nodePermissions(s3, "w"), p3)) throw new R2.ErrnoError(p3);
        R2.hashRemoveNode(l3);
        try {
          s3.node_ops.rename(l3, c3, a3), l3.parent = c3;
        } catch (e32) {
          throw e32;
        } finally {
          R2.hashAddNode(l3);
        }
      }
    },
    rmdir(e31) {
      var t4 = R2.lookupPath(e31, { parent: true }).node, n3 = j2.basename(e31), r3 = R2.lookupNode(t4, n3), i3 = R2.mayDelete(t4, n3, true);
      if (i3) throw new R2.ErrnoError(i3);
      if (!t4.node_ops.rmdir) throw new R2.ErrnoError(63);
      if (R2.isMountpoint(r3)) throw new R2.ErrnoError(10);
      t4.node_ops.rmdir(t4, n3), R2.destroyNode(r3);
    },
    readdir(e31) {
      var t4 = R2.lookupPath(e31, { follow: true }).node;
      return R2.checkOpExists(t4.node_ops.readdir, 54)(t4);
    },
    unlink(e31) {
      var t4 = R2.lookupPath(e31, { parent: true }).node;
      if (!t4) throw new R2.ErrnoError(44);
      var n3 = j2.basename(e31), r3 = R2.lookupNode(t4, n3), i3 = R2.mayDelete(t4, n3, false);
      if (i3) throw new R2.ErrnoError(i3);
      if (!t4.node_ops.unlink) throw new R2.ErrnoError(63);
      if (R2.isMountpoint(r3)) throw new R2.ErrnoError(10);
      t4.node_ops.unlink(t4, n3), R2.destroyNode(r3);
    },
    readlink(e31) {
      var t4 = R2.lookupPath(e31).node;
      if (!t4) throw new R2.ErrnoError(44);
      if (!t4.node_ops.readlink) throw new R2.ErrnoError(28);
      return t4.node_ops.readlink(t4);
    },
    stat(e31, t4) {
      var n3 = R2.lookupPath(e31, { follow: !t4 }).node;
      return R2.checkOpExists(n3.node_ops.getattr, 63)(n3);
    },
    fstat(e31) {
      var t4 = R2.getStreamChecked(e31), n3 = t4.node, r3 = t4.stream_ops.getattr, i3 = r3 ? t4 : n3;
      return r3 ?? (r3 = n3.node_ops.getattr), R2.checkOpExists(r3, 63), r3(i3);
    },
    lstat(e31) {
      return R2.stat(e31, true);
    },
    doChmod(e31, t4, n3, r3) {
      R2.doSetAttr(e31, t4, {
        mode: n3 & 4095 | t4.mode & -4096,
        ctime: Date.now(),
        dontFollow: r3
      });
    },
    chmod(e31, t4, n3) {
      var r3 = typeof e31 == "string" ? R2.lookupPath(e31, { follow: !n3 }).node : e31;
      R2.doChmod(null, r3, t4, n3);
    },
    lchmod(e31, t4) {
      R2.chmod(e31, t4, true);
    },
    fchmod(e31, t4) {
      var n3 = R2.getStreamChecked(e31);
      R2.doChmod(n3, n3.node, t4, false);
    },
    doChown(e31, t4, n3) {
      R2.doSetAttr(e31, t4, {
        timestamp: Date.now(),
        dontFollow: n3
      });
    },
    chown(e31, t4, n3, r3) {
      var i3 = typeof e31 == "string" ? R2.lookupPath(e31, { follow: !r3 }).node : e31;
      R2.doChown(null, i3, r3);
    },
    lchown(e31, t4, n3) {
      R2.chown(e31, t4, n3, true);
    },
    fchown(e31, t4, n3) {
      var r3 = R2.getStreamChecked(e31);
      R2.doChown(r3, r3.node, false);
    },
    doTruncate(e31, t4, n3) {
      if (R2.isDir(t4.mode)) throw new R2.ErrnoError(31);
      if (!R2.isFile(t4.mode)) throw new R2.ErrnoError(28);
      var r3 = R2.nodePermissions(t4, "w");
      if (r3) throw new R2.ErrnoError(r3);
      R2.doSetAttr(e31, t4, {
        size: n3,
        timestamp: Date.now()
      });
    },
    truncate(e31, t4) {
      if (t4 < 0) throw new R2.ErrnoError(28);
      var n3 = typeof e31 == "string" ? R2.lookupPath(e31, { follow: true }).node : e31;
      R2.doTruncate(null, n3, t4);
    },
    ftruncate(e31, t4) {
      var n3 = R2.getStreamChecked(e31);
      if (t4 < 0 || !(n3.flags & 2097155)) throw new R2.ErrnoError(28);
      R2.doTruncate(n3, n3.node, t4);
    },
    utime(e31, t4, n3, r3) {
      var i3 = R2.lookupPath(e31, { follow: !r3 });
      R2.doSetAttr(null, i3.node, {
        atime: t4,
        mtime: n3,
        dontFollow: r3
      });
    },
    open(e31, t4, n3 = 438) {
      if (e31 === "") throw new R2.ErrnoError(44);
      t4 = Re2(t4), n3 = t4 & 64 ? n3 & 4095 | 32768 : 0;
      var r3, i3;
      if (typeof e31 == "object") r3 = e31;
      else {
        i3 = e31.endsWith("/");
        var a3 = R2.lookupPath(e31, {
          follow: !(t4 & 131072),
          noent_okay: true
        });
        r3 = a3.node, e31 = a3.path;
      }
      var o3 = false;
      if (t4 & 64) {
        if (r3) {
          if (t4 & 128) throw new R2.ErrnoError(20);
        } else if (i3) throw new R2.ErrnoError(31);
        else r3 = R2.mknod(e31, n3 | 511, 0), o3 = true;
      }
      if (!r3) throw new R2.ErrnoError(44);
      if (R2.isChrdev(r3.mode) && (t4 &= -513), t4 & 65536 && !R2.isDir(r3.mode)) throw new R2.ErrnoError(54);
      if (!o3) {
        var s3 = R2.mayOpen(r3, t4);
        if (s3) throw new R2.ErrnoError(s3);
      }
      t4 & 512 && !o3 && R2.truncate(r3, 0), t4 &= -131713;
      var c3 = R2.createStream({
        node: r3,
        path: R2.getPath(r3),
        flags: t4,
        seekable: true,
        position: 0,
        stream_ops: r3.stream_ops,
        ungotten: [],
        error: false
      });
      return c3.stream_ops.open && c3.stream_ops.open(c3), o3 && R2.chmod(r3, n3 & 511), c3;
    },
    close(e31) {
      if (R2.isClosed(e31)) throw new R2.ErrnoError(8);
      e31.getdents && (e31.getdents = null), e31.node?.notifyListeners(32);
      try {
        e31.stream_ops.close && e31.stream_ops.close(e31);
      } catch (e32) {
        throw e32;
      } finally {
        R2.closeStream(e31.fd);
      }
      e31.fd = null;
    },
    isClosed(e31) {
      return e31.fd === null;
    },
    llseek(e31, t4, n3) {
      if (R2.isClosed(e31)) throw new R2.ErrnoError(8);
      if (!e31.seekable || !e31.stream_ops.llseek) throw new R2.ErrnoError(70);
      if (n3 != 0 && n3 != 1 && n3 != 2) throw new R2.ErrnoError(28);
      return e31.position = e31.stream_ops.llseek(e31, t4, n3), e31.ungotten = [], e31.position;
    },
    read(e31, t4, n3, r3, i3) {
      if (r3 < 0 || i3 < 0) throw new R2.ErrnoError(28);
      if (R2.isClosed(e31) || (e31.flags & 2097155) == 1) throw new R2.ErrnoError(8);
      if (R2.isDir(e31.node.mode)) throw new R2.ErrnoError(31);
      if (!e31.stream_ops.read) throw new R2.ErrnoError(28);
      var a3 = i3 !== void 0;
      if (!a3) i3 = e31.position;
      else if (!e31.seekable) throw new R2.ErrnoError(70);
      var o3 = e31.stream_ops.read(e31, t4, n3, r3, i3);
      return a3 || (e31.position += o3), o3;
    },
    write(e31, t4, n3, r3, i3, a3) {
      if (r3 < 0 || i3 < 0) throw new R2.ErrnoError(28);
      if (R2.isClosed(e31) || !(e31.flags & 2097155)) throw new R2.ErrnoError(8);
      if (R2.isDir(e31.node.mode)) throw new R2.ErrnoError(31);
      if (!e31.stream_ops.write) throw new R2.ErrnoError(28);
      e31.seekable && e31.flags & 1024 && R2.llseek(e31, 0, 2);
      var o3 = i3 !== void 0;
      if (!o3) i3 = e31.position;
      else if (!e31.seekable) throw new R2.ErrnoError(70);
      var s3 = e31.stream_ops.write(e31, t4, n3, r3, i3, a3);
      return o3 || (e31.position += s3), s3;
    },
    mmap(e31, t4, n3, r3, i3) {
      if (r3 & 2 && !(i3 & 2) && (e31.flags & 2097155) != 2 || (e31.flags & 2097155) == 1) throw new R2.ErrnoError(2);
      if (!e31.stream_ops.mmap) throw new R2.ErrnoError(43);
      if (!t4) throw new R2.ErrnoError(28);
      return e31.stream_ops.mmap(e31, t4, n3, r3, i3);
    },
    msync(e31, t4, n3, r3, i3) {
      return e31.stream_ops.msync ? e31.stream_ops.msync(e31, t4, n3, r3, i3) : 0;
    },
    ioctl(e31, t4, n3) {
      if (!e31.stream_ops.ioctl) throw new R2.ErrnoError(59);
      return e31.stream_ops.ioctl(e31, t4, n3);
    },
    readFile(e31, t4 = {}) {
      t4.flags = t4.flags ?? 0, t4.encoding = t4.encoding ?? "binary", t4.encoding !== "utf8" && t4.encoding !== "binary" && v2(`Invalid encoding type "${t4.encoding}"`);
      var n3 = R2.open(e31, t4.flags), r3 = R2.stat(e31).size, i3 = new Uint8Array(r3);
      return R2.read(n3, i3, 0, r3, 0), t4.encoding === "utf8" && (i3 = Ae2(i3)), R2.close(n3), i3;
    },
    writeFile(e31, t4, n3 = {}) {
      n3.flags = n3.flags ?? 577;
      var r3 = R2.open(e31, n3.flags, n3.mode);
      t4 = ze2(t4), R2.write(r3, t4, 0, t4.byteLength, void 0, n3.canOwn), R2.close(r3);
    },
    cwd: () => R2.currentPath,
    chdir(e31) {
      var t4 = R2.lookupPath(e31, { follow: true });
      if (t4.node === null) throw new R2.ErrnoError(44);
      if (!R2.isDir(t4.node.mode)) throw new R2.ErrnoError(54);
      var n3 = R2.nodePermissions(t4.node, "x");
      if (n3) throw new R2.ErrnoError(n3);
      R2.currentPath = t4.path;
    },
    createDefaultDirectories() {
      R2.mkdir("/tmp"), R2.mkdir("/home"), R2.mkdir("/home/web_user");
    },
    createDefaultDevices() {
      R2.mkdir("/dev"), R2.registerDevice(R2.makedev(1, 3), {
        read: () => 0,
        write: (e32, t5, n4, r3, i3) => r3,
        llseek: () => 0
      }), R2.mkdev("/dev/null", R2.makedev(1, 3)), P2.register(R2.makedev(5, 0), P2.default_tty_ops), P2.register(R2.makedev(6, 0), P2.default_tty1_ops), R2.mkdev("/dev/tty", R2.makedev(5, 0)), R2.mkdev("/dev/tty1", R2.makedev(6, 0));
      var e31 = /* @__PURE__ */ new Uint8Array(1024), t4 = 0, n3 = () => (t4 || (t4 = (De2(e31), e31.byteLength)), e31[--t4]);
      R2.createDevice("/dev", "random", n3), R2.createDevice("/dev", "urandom", n3), R2.mkdir("/dev/shm"), R2.mkdir("/dev/shm/tmp");
    },
    createSpecialDirectories() {
      R2.mkdir("/proc");
      var e31 = R2.mkdir("/proc/self");
      R2.mkdir("/proc/self/fd"), R2.mount({ mount() {
        var t4 = R2.createNode(e31, "fd", 16895, 73);
        return t4.stream_ops = { llseek: I2.stream_ops.llseek }, t4.node_ops = {
          lookup(e32, t5) {
            var n3 = +t5, r3 = R2.getStreamChecked(n3), i3 = {
              parent: null,
              mount: { mountpoint: "fake" },
              node_ops: { readlink: () => r3.path },
              id: n3 + 1
            };
            return i3.parent = i3, i3;
          },
          readdir() {
            return Array.from(R2.streams.entries()).filter(([e32, t5]) => t5).map(([e32, t5]) => e32.toString());
          }
        }, t4;
      } }, {}, "/proc/self/fd");
    },
    createStandardStreams(e31, t4, n3) {
      e31 ? R2.createDevice("/dev", "stdin", e31) : R2.symlink("/dev/tty", "/dev/stdin"), t4 ? R2.createDevice("/dev", "stdout", null, t4) : R2.symlink("/dev/tty", "/dev/stdout"), n3 ? R2.createDevice("/dev", "stderr", null, n3) : R2.symlink("/dev/tty1", "/dev/stderr"), R2.open("/dev/stdin", 0), R2.open("/dev/stdout", 1), R2.open("/dev/stderr", 1);
    },
    staticInit() {
      R2.nameTable = Array(4096), R2.mount(I2, {}, "/"), R2.createDefaultDirectories(), R2.createDefaultDevices(), R2.createSpecialDirectories(), R2.filesystems = { MEMFS: I2 };
    },
    init(e31, t4, n3) {
      R2.initialized = true, R2.createStandardStreams(e31, t4, n3);
    },
    quit() {
      R2.initialized = false;
      for (var e31 of R2.streams) e31 && R2.close(e31);
    },
    findObject(e31, t4) {
      var n3 = R2.analyzePath(e31, t4);
      return n3.exists ? n3.object : null;
    },
    analyzePath(e31, t4) {
      try {
        var n3 = R2.lookupPath(e31, { follow: !t4 });
        e31 = n3.path;
      } catch {
      }
      var r3 = {
        isRoot: false,
        exists: false,
        error: 0,
        name: null,
        path: null,
        object: null,
        parentExists: false,
        parentPath: null,
        parentObject: null
      };
      try {
        var n3 = R2.lookupPath(e31, { parent: true });
        r3.parentExists = true, r3.parentPath = n3.path, r3.parentObject = n3.node, r3.name = j2.basename(e31), n3 = R2.lookupPath(e31, { follow: !t4 }), r3.exists = true, r3.path = n3.path, r3.object = n3.node, r3.name = n3.node.name, r3.isRoot = n3.path === "/";
      } catch (e32) {
        r3.error = e32.errno;
      }
      return r3;
    },
    createPath(e31, t4, n3, r3) {
      e31 = typeof e31 == "string" ? e31 : R2.getPath(e31);
      for (var i3 = t4.split("/").reverse(); i3.length; ) {
        var a3 = i3.pop();
        if (a3) {
          var o3 = j2.join2(e31, a3);
          try {
            R2.mkdir(o3);
          } catch (e32) {
            if (e32.errno != 20) throw e32;
          }
          e31 = o3;
        }
      }
      return o3;
    },
    createFile(e31, t4, n3, r3, i3) {
      var a3 = j2.join2(typeof e31 == "string" ? e31 : R2.getPath(e31), t4), o3 = Be2(r3, i3);
      return R2.create(a3, o3);
    },
    createDataFile(e31, t4, n3, r3, i3, a3) {
      var o3 = t4;
      e31 && (e31 = typeof e31 == "string" ? e31 : R2.getPath(e31), o3 = t4 ? j2.join2(e31, t4) : e31);
      var s3 = Be2(r3, i3), c3 = R2.create(o3, s3);
      if (n3) {
        n3 = ze2(n3), R2.chmod(c3, s3 | 146);
        var l3 = R2.open(c3, 577);
        R2.write(l3, n3, 0, n3.length, 0, a3), R2.close(l3), R2.chmod(c3, s3);
      }
    },
    createDevice(e31, t4, n3, r3) {
      var _a6;
      var i3 = j2.join2(typeof e31 == "string" ? e31 : R2.getPath(e31), t4), a3 = Be2(!!n3, !!r3);
      (_a6 = R2.createDevice).major ?? (_a6.major = 64);
      var o3 = R2.makedev(R2.createDevice.major++, 0);
      return R2.registerDevice(o3, {
        open(e32) {
          e32.seekable = false;
        },
        close(e32) {
          r3?.buffer?.length && r3(10);
        },
        read(e32, t5, r4, i4, a4) {
          for (var o4 = 0, s3 = 0; s3 < i4; s3++) {
            var c3;
            try {
              c3 = n3();
            } catch {
              throw new R2.ErrnoError(29);
            }
            if (c3 === void 0 && !o4) throw new R2.ErrnoError(6);
            if (c3 == null) break;
            o4++, t5[r4 + s3] = c3;
          }
          return o4 && (e32.node.atime = Date.now()), o4;
        },
        write(e32, t5, n4, i4, a4) {
          for (var o4 = 0; o4 < i4; o4++) try {
            r3(t5[n4 + o4]);
          } catch {
            throw new R2.ErrnoError(29);
          }
          return i4 && (e32.node.mtime = e32.node.ctime = Date.now()), o4;
        }
      }), R2.mkdev(i3, a3, o3);
    },
    forceLoadFile(e31) {
      if (e31.isDevice || e31.isFolder || e31.link || e31.contents) return true;
      if (globalThis.XMLHttpRequest) v2("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
      else try {
        e31.contents = u2(e31.url);
      } catch {
        throw new R2.ErrnoError(29);
      }
    },
    createLazyFile(e31, t4, n3, i3, a3) {
      class o3 {
        constructor() {
          __publicField(this, "lengthKnown", false);
          __publicField(this, "chunks", []);
        }
        get(e32) {
          if (!(e32 > this.length - 1 || e32 < 0)) {
            var t5 = e32 % this.chunkSize, n4 = e32 / this.chunkSize | 0;
            return this.getter(n4)[t5];
          }
        }
        setDataGetter(e32) {
          this.getter = e32;
        }
        cacheLength() {
          var e32 = new XMLHttpRequest();
          e32.open("HEAD", n3, false), e32.send(null), e32.status >= 200 && e32.status < 300 || e32.status === 304 || v2(`Couldn't load ${n3}. Status: ${e32.status}`);
          var t5 = Number(e32.getResponseHeader("Content-length")), r3, i4 = (r3 = e32.getResponseHeader("Accept-Ranges")) && r3 === "bytes", a4 = (r3 = e32.getResponseHeader("Content-Encoding")) && r3 === "gzip", o4 = 1048576;
          i4 || (o4 = t5);
          var s4 = (e33, r4) => {
            e33 > r4 && v2(`invalid range (${e33}, ${r4}) or no bytes requested!`), r4 > t5 - 1 && v2(`only ${t5} bytes available! programmer error!`);
            var i5 = new XMLHttpRequest();
            return i5.open("GET", n3, false), t5 !== o4 && i5.setRequestHeader("Range", `bytes=${e33}-${r4}`), i5.responseType = "arraybuffer", i5.overrideMimeType && i5.overrideMimeType("text/plain; charset=x-user-defined"), i5.send(null), i5.status >= 200 && i5.status < 300 || i5.status === 304 || v2(`Couldn't load ${n3}. Status: ${i5.status}`), i5.response === void 0 ? Ne2(i5.responseText ?? "", true) : new Uint8Array(i5.response || []);
          }, c4 = this;
          c4.setDataGetter((e33) => {
            var n4 = e33 * o4, r4 = (e33 + 1) * o4 - 1;
            return r4 = Math.min(r4, t5 - 1), c4.chunks[e33] === void 0 && (c4.chunks[e33] = s4(n4, r4)), c4.chunks[e33] === void 0 && v2("doXHR failed!"), c4.chunks[e33];
          }), (a4 || !t5) && (o4 = t5 = 1, t5 = this.getter(0).length, o4 = t5, d2("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = t5, this._chunkSize = o4, this.lengthKnown = true;
        }
        get length() {
          return this.lengthKnown || this.cacheLength(), this._length;
        }
        get chunkSize() {
          return this.lengthKnown || this.cacheLength(), this._chunkSize;
        }
      }
      if (globalThis.XMLHttpRequest) {
        r2 || v2("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
        var s3 = {
          isDevice: false,
          contents: new o3()
        };
      } else var s3 = {
        isDevice: false,
        url: n3
      };
      var c3 = R2.createFile(e31, t4, s3, i3, a3);
      s3.contents ? c3.contents = s3.contents : s3.url && (c3.contents = null, c3.url = s3.url), Object.defineProperties(c3, { usedBytes: { get: function() {
        return this.contents.length;
      } } });
      var l3 = {};
      for (let [e32, t5] of Object.entries(c3.stream_ops)) l3[e32] = (...e33) => (R2.forceLoadFile(c3), t5(...e33));
      function u3(e32, t5, n4, r3, i4) {
        var a4 = e32.node.contents;
        if (i4 >= a4.length) return 0;
        var o4 = Math.min(a4.length - i4, r3);
        if (a4.slice) for (var s4 = 0; s4 < o4; s4++) t5[n4 + s4] = a4[i4 + s4];
        else for (var s4 = 0; s4 < o4; s4++) t5[n4 + s4] = a4.get(i4 + s4);
        return o4;
      }
      return l3.read = (e32, t5, n4, r3, i4) => (R2.forceLoadFile(c3), u3(e32, t5, n4, r3, i4)), l3.mmap = (e32, t5, n4, r3, i4) => {
        R2.forceLoadFile(c3);
        var a4 = Le2(t5);
        if (!a4) throw new R2.ErrnoError(48);
        return u3(e32, b2, a4, t5, n4), {
          ptr: a4,
          allocated: true
        };
      }, c3.stream_ops = l3, c3;
    }
  }, $e2 = (e31, t4, n3) => e31 ? Ae2(F2, e31, t4, n3) : "", z2, B2, V2, H2 = {
    currentUmask: 18,
    calculateAt(e31, t4, n3) {
      if (j2.isAbs(t4)) return t4;
      var r3 = e31 === -100 ? R2.cwd() : H2.getStreamFromFD(e31).path;
      if (t4.length == 0) {
        if (!n3) throw new R2.ErrnoError(44);
        return r3;
      }
      return r3 + "/" + t4;
    },
    writeStat(e31, t4) {
      B2[e31 / 4] = t4.dev, B2[(e31 + 4) / 4] = t4.mode, k2[(e31 + 8) / 8] = BigInt(t4.nlink), B2[(e31 + 16) / 4] = t4.uid, B2[(e31 + 20) / 4] = t4.gid, B2[(e31 + 24) / 4] = t4.rdev, V2[(e31 + 32) / 8] = BigInt(t4.size), z2[(e31 + 40) / 4] = 4096, z2[(e31 + 44) / 4] = t4.blocks;
      var n3 = t4.atime.getTime(), r3 = t4.mtime.getTime(), i3 = t4.ctime.getTime();
      return V2[(e31 + 48) / 8] = BigInt(Math.floor(n3 / 1e3)), k2[(e31 + 56) / 8] = BigInt(n3 % 1e3 * 1e3 * 1e3), V2[(e31 + 64) / 8] = BigInt(Math.floor(r3 / 1e3)), k2[(e31 + 72) / 8] = BigInt(r3 % 1e3 * 1e3 * 1e3), V2[(e31 + 80) / 8] = BigInt(Math.floor(i3 / 1e3)), k2[(e31 + 88) / 8] = BigInt(i3 % 1e3 * 1e3 * 1e3), V2[(e31 + 96) / 8] = BigInt(t4.ino), 0;
    },
    writeStatFs(e31, t4) {
      B2[(e31 + 8) / 4] = t4.bsize, B2[(e31 + 72) / 4] = t4.bsize, V2[(e31 + 16) / 8] = BigInt(t4.blocks), V2[(e31 + 24) / 8] = BigInt(t4.bfree), V2[(e31 + 32) / 8] = BigInt(t4.bavail), V2[(e31 + 40) / 8] = BigInt(t4.files), V2[(e31 + 48) / 8] = BigInt(t4.ffree), B2[(e31 + 56) / 4] = t4.fsid, B2[(e31 + 80) / 4] = t4.flags, B2[(e31 + 64) / 4] = t4.namelen;
    },
    doMsync(e31, t4, n3, r3, i3) {
      if (!R2.isFile(t4.node.mode)) throw new R2.ErrnoError(43);
      if (r3 & 2) return 0;
      var a3 = F2.subarray(e31, e31 + n3);
      R2.msync(t4, a3, i3, n3, r3);
    },
    getStreamFromFD(e31) {
      return R2.getStreamChecked(e31);
    },
    varargs: void 0,
    getStr(e31) {
      return $e2(e31);
    }
  };
  function U2(e31, t4) {
    e31 = C2(e31);
    try {
      return e31 = H2.getStr(e31), R2.chmod(e31, t4), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function et2(e31) {
    try {
      var t4 = H2.getStreamFromFD(e31);
      return R2.dupStream(t4).fd;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function tt2(e31, t4, n3, r3) {
    t4 = C2(t4);
    try {
      if (t4 = H2.getStr(t4), t4 = H2.calculateAt(e31, t4), n3 & -8) return -28;
      var i3 = R2.lookupPath(t4, { follow: true }).node;
      if (!i3) return -44;
      var a3 = "";
      return n3 & 4 && (a3 += "r"), n3 & 2 && (a3 += "w"), n3 & 1 && (a3 += "x"), a3 && R2.nodePermissions(i3, a3) ? -2 : 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function nt2(e31, t4, n3, r3) {
    n3 = C2(n3), r3 = C2(r3);
    try {
      if (isNaN(n3) || isNaN(r3)) return -22;
      if (t4 != 0) return -138;
      if (n3 < 0 || r3 < 0) return -28;
      if (!H2.getStreamFromFD(e31).seekable) return -70;
      var i3 = R2.fstat(e31).size, a3 = n3 + r3;
      return a3 > i3 && R2.ftruncate(e31, a3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function rt2(e31, t4) {
    try {
      return R2.fchmod(e31, t4), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  var it2 = () => {
    var e31 = Number(k2[H2.varargs / 8]);
    return H2.varargs += 8, e31;
  }, at2 = () => {
    var e31 = z2[H2.varargs / 4];
    return H2.varargs += 4, e31;
  }, W2;
  function ot2(e31, t4, n3) {
    n3 = C2(n3), H2.varargs = n3;
    try {
      var r3 = H2.getStreamFromFD(e31);
      switch (t4) {
        case 0:
          var i3 = at2();
          if (i3 < 0) return -28;
          for (; R2.streams[i3]; ) i3++;
          return R2.dupStream(r3, i3).fd;
        case 1:
        case 2:
          return 0;
        case 3:
          return r3.flags;
        case 4:
          var i3 = at2(), a3 = 289792;
          return r3.flags = r3.flags & ~a3 | i3 & a3, 0;
        case 5:
          var i3 = it2(), o3 = 0;
          return W2[(i3 + o3) / 2] = 2, 0;
        case 6:
        case 7:
          return 0;
      }
      return -28;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function st2(e31, t4) {
    t4 = C2(t4);
    try {
      return H2.writeStat(t4, R2.fstat(e31));
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  var ct2 = (e31, t4, n3) => Me2(e31, F2, t4, n3);
  function lt2(e31, t4) {
    e31 = C2(e31), t4 = C2(t4);
    try {
      if (!t4) return -28;
      var n3 = R2.cwd(), r3 = N2(n3) + 1;
      return t4 < r3 ? -68 : (ct2(n3, e31, t4), r3);
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function ut2(e31, t4, n3) {
    t4 = C2(t4), n3 = C2(n3);
    try {
      var r3 = H2.getStreamFromFD(e31);
      r3.getdents || (r3.getdents = R2.readdir(r3.path));
      for (var i3 = 280, a3 = 0, o3 = R2.llseek(r3, 0, 1), s3 = Math.floor(o3 / i3), c3 = Math.min(r3.getdents.length, s3 + Math.floor(n3 / i3)), l3 = s3; l3 < c3; l3++) {
        var u3, d3, f3 = r3.getdents[l3];
        if (f3 === ".") u3 = r3.node.id, d3 = 4;
        else if (f3 === "..") u3 = R2.lookupPath(r3.path, { parent: true }).node.id, d3 = 4;
        else {
          var p3;
          try {
            p3 = R2.lookupNode(r3.node, f3);
          } catch (e32) {
            if (e32?.errno === 28) continue;
            throw e32;
          }
          u3 = p3.id, d3 = R2.isChrdev(p3.mode) ? 2 : R2.isDir(p3.mode) ? 4 : R2.isLink(p3.mode) ? 10 : 8;
        }
        V2[(t4 + a3) / 8] = BigInt(u3), V2[(t4 + a3 + 8) / 8] = BigInt((l3 + 1) * i3), W2[(t4 + a3 + 16) / 2] = 280, b2[t4 + a3 + 18] = d3, ct2(f3, t4 + a3 + 19, 256), a3 += i3;
      }
      return R2.llseek(r3, l3 * i3, 0), a3;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function dt2(e31, t4, n3) {
    n3 = C2(n3), H2.varargs = n3;
    try {
      var r3 = H2.getStreamFromFD(e31);
      switch (t4) {
        case 21509:
          return r3.tty ? 0 : -59;
        case 21505:
          if (!r3.tty) return -59;
          if (r3.tty.ops.ioctl_tcgets) {
            var i3 = r3.tty.ops.ioctl_tcgets(r3), a3 = it2();
            z2[a3 / 4] = i3.c_iflag || 0, z2[(a3 + 4) / 4] = i3.c_oflag || 0, z2[(a3 + 8) / 4] = i3.c_cflag || 0, z2[(a3 + 12) / 4] = i3.c_lflag || 0;
            for (var o3 = 0; o3 < 32; o3++) b2[a3 + o3 + 17] = i3.c_cc[o3] || 0;
            return 0;
          }
          return 0;
        case 21510:
        case 21511:
        case 21512:
          return r3.tty ? 0 : -59;
        case 21506:
        case 21507:
        case 21508:
          if (!r3.tty) return -59;
          if (r3.tty.ops.ioctl_tcsets) {
            for (var a3 = it2(), s3 = z2[a3 / 4], c3 = z2[(a3 + 4) / 4], l3 = z2[(a3 + 8) / 4], u3 = z2[(a3 + 12) / 4], d3 = [], o3 = 0; o3 < 32; o3++) d3.push(b2[a3 + o3 + 17]);
            return r3.tty.ops.ioctl_tcsets(r3.tty, t4, {
              c_iflag: s3,
              c_oflag: c3,
              c_cflag: l3,
              c_lflag: u3,
              c_cc: d3
            });
          }
          return 0;
        case 21519:
          if (!r3.tty) return -59;
          var a3 = it2();
          return z2[a3 / 4] = 0, 0;
        case 21520:
          return r3.tty ? -28 : -59;
        case 21537:
        case 21531:
          var a3 = it2();
          return R2.ioctl(r3, t4, a3);
        case 21523:
          if (!r3.tty) return -59;
          if (r3.tty.ops.ioctl_tiocgwinsz) {
            var f3 = r3.tty.ops.ioctl_tiocgwinsz(r3.tty), a3 = it2();
            W2[a3 / 2] = f3[0], W2[(a3 + 2) / 2] = f3[1];
          }
          return 0;
        case 21524:
          return r3.tty ? 0 : -59;
        case 21515:
          return r3.tty ? 0 : -59;
        default:
          return -28;
      }
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function ft2(e31, t4) {
    e31 = C2(e31), t4 = C2(t4);
    try {
      return e31 = H2.getStr(e31), H2.writeStat(t4, R2.lstat(e31));
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function pt2(e31, t4, n3, r3) {
    t4 = C2(t4), n3 = C2(n3);
    try {
      t4 = H2.getStr(t4);
      var i3 = r3 & 256, a3 = r3 & 4096;
      return r3 &= -6401, t4 = H2.calculateAt(e31, t4, a3), H2.writeStat(n3, i3 ? R2.lstat(t4) : R2.stat(t4));
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function mt2(e31, t4, n3, r3) {
    t4 = C2(t4), r3 = C2(r3), H2.varargs = r3;
    try {
      t4 = H2.getStr(t4), t4 = H2.calculateAt(e31, t4);
      var i3 = r3 ? at2() : 0;
      return n3 & 64 && (i3 &= ~H2.currentUmask), R2.open(t4, n3, i3).fd;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function ht2(e31, t4, n3, r3) {
    t4 = C2(t4), n3 = C2(n3), r3 = C2(r3);
    try {
      if (t4 = H2.getStr(t4), t4 = H2.calculateAt(e31, t4), r3 <= 0) return -28;
      var i3 = R2.readlink(t4), a3 = Math.min(r3, N2(i3)), o3 = b2[n3 + a3];
      return ct2(i3, n3, r3 + 1), b2[n3 + a3] = o3, a3;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function gt2(e31, t4, n3, r3) {
    t4 = C2(t4), r3 = C2(r3);
    try {
      return t4 = H2.getStr(t4), r3 = H2.getStr(r3), t4 = H2.calculateAt(e31, t4), r3 = H2.calculateAt(n3, r3), R2.rename(t4, r3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function _t2(e31) {
    e31 = C2(e31);
    try {
      return e31 = H2.getStr(e31), R2.rmdir(e31), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function vt2(e31, t4) {
    e31 = C2(e31), t4 = C2(t4);
    try {
      return e31 = H2.getStr(e31), H2.writeStat(t4, R2.stat(e31));
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function yt2(e31, t4, n3) {
    e31 = C2(e31), n3 = C2(n3);
    try {
      return e31 = H2.getStr(e31), n3 = H2.getStr(n3), n3 = H2.calculateAt(t4, n3), R2.symlink(e31, n3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function bt2(e31, t4, n3) {
    t4 = C2(t4);
    try {
      if (t4 = H2.getStr(t4), t4 = H2.calculateAt(e31, t4), !n3) R2.unlink(t4);
      else if (n3 === 512) R2.rmdir(t4);
      else return -28;
      return 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  var xt2 = () => v2(""), St2 = {}, Ct2 = (e31) => {
    for (; e31.length; ) {
      var t4 = e31.pop();
      e31.pop()(t4);
    }
  };
  function wt2(e31) {
    return this.fromWireType(Number(k2[e31 / 8]));
  }
  var Tt2 = {}, Et2 = {}, Dt2 = {};
  class Ot2 extends Error {
    constructor(e31) {
      super(e31), this.name = "InternalError";
    }
  }
  var kt2 = (e31) => {
    throw new Ot2(e31);
  }, At2 = (e31, t4, n3) => {
    e31.forEach((e32) => Dt2[e32] = t4);
    function r3(t5) {
      var r4 = n3(t5);
      r4.length !== e31.length && kt2("Mismatched type converter count");
      for (var i4 = 0; i4 < e31.length; ++i4) Y2(e31[i4], r4[i4]);
    }
    var i3 = Array(t4.length), a3 = [], o3 = 0;
    for (let [e32, n4] of t4.entries()) Et2.hasOwnProperty(n4) ? i3[e32] = Et2[n4] : (a3.push(n4), Tt2.hasOwnProperty(n4) || (Tt2[n4] = []), Tt2[n4].push(() => {
      i3[e32] = Et2[n4], ++o3, o3 === a3.length && r3(i3);
    }));
    a3.length === 0 && r3(i3);
  }, G2 = function(e31) {
    e31 = C2(e31);
    var t4 = St2[e31];
    delete St2[e31];
    var n3 = t4.rawConstructor, r3 = t4.rawDestructor, i3 = t4.fields, a3 = i3.map((e32) => e32.getterReturnType).concat(i3.map((e32) => e32.setterArgumentType));
    At2([e31], a3, (e32) => {
      var a4 = {};
      for (var [o3, s3] of i3.entries()) {
        let t5 = e32[o3], n4 = s3.getter, r4 = s3.getterContext, c3 = e32[o3 + i3.length], l3 = s3.setter, u3 = s3.setterContext;
        a4[s3.fieldName] = {
          read: (e33) => t5.fromWireType(n4(r4, e33)),
          write: (e33, t6) => {
            var n5 = [];
            l3(u3, e33, c3.toWireType(n5, t6)), Ct2(n5);
          },
          optional: t5.optional
        };
      }
      return [{
        name: t4.name,
        fromWireType: (e33) => {
          var t5 = {};
          for (var n4 in a4) t5[n4] = a4[n4].read(e33);
          return r3(e33), t5;
        },
        toWireType: (e33, t5) => {
          for (var i4 in a4) if (!(i4 in t5) && !a4[i4].optional) throw TypeError(`Missing field: "${i4}"`);
          var o4 = n3();
          for (i4 in a4) a4[i4].write(o4, t5[i4]);
          return e33 !== null && e33.push(r3, o4), o4;
        },
        readValueFromPointer: wt2,
        destructorFunction: r3
      }];
    });
  }, K2 = (e31) => {
    for (var t4 = ""; ; ) {
      var n3 = F2[e31++];
      if (!n3) return t4;
      t4 += String.fromCharCode(n3);
    }
  };
  class q2 extends Error {
    constructor(e31) {
      super(e31), this.name = "BindingError";
    }
  }
  var J2 = (e31) => {
    throw new q2(e31);
  };
  function jt2(e31, t4, n3 = {}) {
    var r3 = t4.name;
    if (e31 || J2(`type "${r3}" must have a positive integer typeid pointer`), Et2.hasOwnProperty(e31)) {
      if (n3.ignoreDuplicateRegistrations) return;
      J2(`Cannot register type '${r3}' twice`);
    }
    if (Et2[e31] = t4, delete Dt2[e31], Tt2.hasOwnProperty(e31)) {
      var i3 = Tt2[e31];
      delete Tt2[e31], i3.forEach((e32) => e32());
    }
  }
  function Y2(e31, t4, n3 = {}) {
    return jt2(e31, t4, n3);
  }
  var Mt2, Nt2 = (e31, t4, n3) => {
    switch (t4) {
      case 1:
        return n3 ? (e32) => b2[e32] : (e32) => F2[e32];
      case 2:
        return n3 ? (e32) => W2[e32 / 2] : (e32) => Mt2[e32 / 2];
      case 4:
        return n3 ? (e32) => z2[e32 / 4] : (e32) => B2[e32 / 4];
      case 8:
        return n3 ? (e32) => V2[e32 / 8] : (e32) => k2[e32 / 8];
      default:
        throw TypeError(`invalid integer width (${t4}): ${e31}`);
    }
  }, Pt2 = function(e31, t4, n3, r3, i3) {
    e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), t4 = K2(t4);
    let a3 = r3 === 0n, o3 = (e32) => e32;
    if (a3) {
      let e32 = n3 * 8;
      o3 = (t5) => typeof t5 == "number" ? t5 >>> 0 : BigInt.asUintN(e32, t5), i3 = o3(i3);
    }
    Y2(e31, {
      name: t4,
      fromWireType: o3,
      toWireType: (e32, t5) => (typeof t5 == "number" && (t5 = BigInt(t5)), t5),
      readValueFromPointer: Nt2(t4, n3, !a3),
      destructorFunction: null
    });
  };
  function Ft2(e31, t4, n3, r3) {
    e31 = C2(e31), t4 = C2(t4), t4 = K2(t4), Y2(e31, {
      name: t4,
      fromWireType: function(e32) {
        return !!e32;
      },
      toWireType: function(e32, t5) {
        return t5 ? n3 : r3;
      },
      readValueFromPointer: function(e32) {
        return this.fromWireType(F2[e32]);
      },
      destructorFunction: null
    });
  }
  var It2 = (e31) => ({
    count: e31.count,
    deleteScheduled: e31.deleteScheduled,
    preservePointerOnDelete: e31.preservePointerOnDelete,
    ptr: e31.ptr,
    ptrType: e31.ptrType,
    smartPtr: e31.smartPtr,
    smartPtrType: e31.smartPtrType
  }), Lt2 = (e31) => {
    function t4(e32) {
      return e32.$$.ptrType.registeredClass.name;
    }
    J2(t4(e31) + " instance already deleted");
  }, Rt2 = false, zt2 = (e31) => {
  }, Bt2 = (e31) => {
    e31.smartPtr ? e31.smartPtrType.rawDestructor(e31.smartPtr) : e31.ptrType.registeredClass.rawDestructor(e31.ptr);
  }, Vt2 = (e31) => {
    --e31.count.value, e31.count.value === 0 && Bt2(e31);
  }, Ht2 = (e31) => globalThis.FinalizationRegistry ? (Rt2 = new FinalizationRegistry((e32) => {
    Vt2(e32.$$);
  }), Ht2 = (e32) => {
    var t4 = e32.$$;
    if (t4.smartPtr) {
      var n3 = { $$: t4 };
      Rt2.register(e32, n3, e32);
    }
    return e32;
  }, zt2 = (e32) => Rt2.unregister(e32), Ht2(e31)) : (Ht2 = (e32) => e32, e31), Ut2 = [], Wt2 = () => {
    for (; Ut2.length; ) {
      var e31 = Ut2.pop();
      e31.$$.deleteScheduled = false, e31.delete();
    }
  }, Gt2, Kt2 = () => {
    let e31 = qt2.prototype;
    Object.assign(e31, {
      isAliasOf(e32) {
        if (!(this instanceof qt2) || !(e32 instanceof qt2)) return false;
        var t5 = this.$$.ptrType.registeredClass, n3 = this.$$.ptr;
        e32.$$ = e32.$$;
        for (var r3 = e32.$$.ptrType.registeredClass, i3 = e32.$$.ptr; t5.baseClass; ) n3 = t5.upcast(n3), t5 = t5.baseClass;
        for (; r3.baseClass; ) i3 = r3.upcast(i3), r3 = r3.baseClass;
        return t5 === r3 && n3 === i3;
      },
      clone() {
        if (this.$$.ptr || Lt2(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
        var e32 = Ht2(Object.create(Object.getPrototypeOf(this), { $$: { value: It2(this.$$) } }));
        return e32.$$.count.value += 1, e32.$$.deleteScheduled = false, e32;
      },
      delete() {
        this.$$.ptr || Lt2(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && J2("Object already scheduled for deletion"), zt2(this), Vt2(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
      },
      isDeleted() {
        return !this.$$.ptr;
      },
      deleteLater() {
        return this.$$.ptr || Lt2(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && J2("Object already scheduled for deletion"), Ut2.push(this), Ut2.length === 1 && Gt2 && Gt2(Wt2), this.$$.deleteScheduled = true, this;
      }
    });
    let t4 = Symbol.dispose;
    t4 && (e31[t4] = e31.delete);
  };
  function qt2() {
  }
  var Jt2 = (e31, t4) => Object.defineProperty(t4, "name", { value: e31 }), Yt2 = {}, Xt2 = (e31, t4, n3) => {
    if (e31[t4].overloadTable === void 0) {
      var r3 = e31[t4];
      e31[t4] = function(...r4) {
        return e31[t4].overloadTable.hasOwnProperty(r4.length) || J2(`Function '${n3}' called with an invalid number of arguments (${r4.length}) - expects one of (${e31[t4].overloadTable})!`), e31[t4].overloadTable[r4.length].apply(this, r4);
      }, e31[t4].overloadTable = [], e31[t4].overloadTable[r3.argCount] = r3;
    }
  }, Zt2 = (e31, n3, r3) => {
    t3.hasOwnProperty(e31) ? ((r3 === void 0 || t3[e31].overloadTable !== void 0 && t3[e31].overloadTable[r3] !== void 0) && J2(`Cannot register public name '${e31}' twice`), Xt2(t3, e31, e31), t3[e31].overloadTable.hasOwnProperty(r3) && J2(`Cannot register multiple overloads of a function with the same number of arguments (${r3})!`), t3[e31].overloadTable[r3] = n3) : (t3[e31] = n3, t3[e31].argCount = r3);
  }, Qt2 = 48, $t2 = 57, en2 = (e31) => {
    e31 = e31.replace(/[^a-zA-Z0-9_]/g, "$");
    var t4 = e31.charCodeAt(0);
    return t4 >= Qt2 && t4 <= $t2 ? `_${e31}` : e31;
  };
  function tn2(e31, t4, n3, r3, i3, a3, o3, s3) {
    this.name = e31, this.constructor = t4, this.instancePrototype = n3, this.rawDestructor = r3, this.baseClass = i3, this.getActualType = a3, this.upcast = o3, this.downcast = s3, this.pureVirtualFunctions = [];
  }
  var nn2 = (e31, t4, n3) => {
    for (; t4 !== n3; ) t4.upcast || J2(`Expected null or instance of ${n3.name}, got an instance of ${t4.name}`), e31 = t4.upcast(e31), t4 = t4.baseClass;
    return e31;
  }, rn2 = (e31) => {
    if (e31 === null) return "null";
    var t4 = typeof e31;
    return t4 === "object" || t4 === "array" || t4 === "function" ? e31.toString() : "" + e31;
  };
  function an2(e31, t4) {
    if (t4 === null) return this.isReference && J2(`null is not a valid ${this.name}`), 0;
    t4.$$ || J2(`Cannot pass "${rn2(t4)}" as a ${this.name}`), t4.$$.ptr || J2(`Cannot pass deleted object as a pointer of type ${this.name}`);
    var n3 = t4.$$.ptrType.registeredClass;
    return nn2(t4.$$.ptr, n3, this.registeredClass);
  }
  function on2(e31, t4) {
    var n3;
    if (t4 === null) return this.isReference && J2(`null is not a valid ${this.name}`), this.isSmartPointer ? (n3 = this.rawConstructor(), e31 !== null && e31.push(this.rawDestructor, n3), n3) : 0;
    t4 && t4.$$ || J2(`Cannot pass "${rn2(t4)}" as a ${this.name}`), t4.$$.ptr || J2(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && t4.$$.ptrType.isConst && J2(`Cannot convert argument of type ${t4.$$.smartPtrType ? t4.$$.smartPtrType.name : t4.$$.ptrType.name} to parameter type ${this.name}`);
    var r3 = t4.$$.ptrType.registeredClass;
    if (n3 = nn2(t4.$$.ptr, r3, this.registeredClass), this.isSmartPointer) switch (t4.$$.smartPtr === void 0 && J2("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
      case 0:
        t4.$$.smartPtrType === this ? n3 = t4.$$.smartPtr : J2(`Cannot convert argument of type ${t4.$$.smartPtrType ? t4.$$.smartPtrType.name : t4.$$.ptrType.name} to parameter type ${this.name}`);
        break;
      case 1:
        n3 = t4.$$.smartPtr;
        break;
      case 2:
        if (t4.$$.smartPtrType === this) n3 = t4.$$.smartPtr;
        else {
          var i3 = t4.clone();
          n3 = this.rawShare(n3, Z.toHandle(() => i3.delete())), e31 !== null && e31.push(this.rawDestructor, n3);
        }
        break;
      default:
        J2("Unsupported sharing policy");
    }
    return n3;
  }
  function sn2(e31, t4) {
    if (t4 === null) return this.isReference && J2(`null is not a valid ${this.name}`), 0;
    t4.$$ || J2(`Cannot pass "${rn2(t4)}" as a ${this.name}`), t4.$$.ptr || J2(`Cannot pass deleted object as a pointer of type ${this.name}`), t4.$$.ptrType.isConst && J2(`Cannot convert argument of type ${t4.$$.ptrType.name} to parameter type ${this.name}`);
    var n3 = t4.$$.ptrType.registeredClass;
    return nn2(t4.$$.ptr, n3, this.registeredClass);
  }
  var cn2 = (e31, t4, n3) => {
    if (t4 === n3) return e31;
    if (n3.baseClass === void 0) return null;
    var r3 = cn2(e31, t4, n3.baseClass);
    return r3 === null ? null : n3.downcast(r3);
  }, ln2 = {}, un2 = (e31, t4) => {
    for (t4 === void 0 && J2("ptr should not be undefined"); e31.baseClass; ) t4 = e31.upcast(t4), e31 = e31.baseClass;
    return t4;
  }, dn = (e31, t4) => (t4 = un2(e31, t4), ln2[t4]), fn = (e31, t4) => (t4.ptrType && t4.ptr || kt2("makeClassHandle requires ptr and ptrType"), !!t4.smartPtrType != !!t4.smartPtr && kt2("Both smartPtrType and smartPtr must be specified"), t4.count = { value: 1 }, Ht2(Object.create(e31, { $$: {
    value: t4,
    writable: true
  } })));
  function pn(e31) {
    e31 = C2(e31);
    var t4 = this.getPointee(e31);
    if (!t4) return this.destructor(e31), null;
    var n3 = dn(this.registeredClass, t4);
    if (n3 !== void 0) {
      if (n3.$$.count.value === 0) return n3.$$.ptr = t4, n3.$$.smartPtr = e31, n3.clone();
      var r3 = n3.clone();
      return this.destructor(e31), r3;
    }
    function i3() {
      return this.isSmartPointer ? fn(this.registeredClass.instancePrototype, {
        ptrType: this.pointeeType,
        ptr: t4,
        smartPtrType: this,
        smartPtr: e31
      }) : fn(this.registeredClass.instancePrototype, {
        ptrType: this,
        ptr: e31
      });
    }
    var a3 = Yt2[this.registeredClass.getActualType(t4)];
    if (!a3) return i3.call(this);
    var o3 = this.isConst ? a3.constPointerType : a3.pointerType, s3 = cn2(t4, this.registeredClass, o3.registeredClass);
    return s3 === null ? i3.call(this) : this.isSmartPointer ? fn(o3.registeredClass.instancePrototype, {
      ptrType: o3,
      ptr: s3,
      smartPtrType: this,
      smartPtr: e31
    }) : fn(o3.registeredClass.instancePrototype, {
      ptrType: o3,
      ptr: s3
    });
  }
  var mn = () => {
    Object.assign(hn.prototype, {
      getPointee(e31) {
        return this.rawGetPointee && (e31 = this.rawGetPointee(e31)), e31;
      },
      destructor(e31) {
        this.rawDestructor?.(e31);
      },
      readValueFromPointer: wt2,
      fromWireType: pn
    });
  };
  function hn(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3) {
    this.name = e31, this.registeredClass = t4, this.isReference = n3, this.isConst = r3, this.isSmartPointer = i3, this.pointeeType = a3, this.sharingPolicy = o3, this.rawGetPointee = s3, this.rawConstructor = c3, this.rawShare = l3, this.rawDestructor = u3, !i3 && t4.baseClass === void 0 ? r3 ? (this.toWireType = an2, this.destructorFunction = null) : (this.toWireType = sn2, this.destructorFunction = null) : this.toWireType = on2;
  }
  var gn = (e31, n3, r3) => {
    t3.hasOwnProperty(e31) || kt2("Replacing nonexistent public symbol"), t3[e31].overloadTable !== void 0 && r3 !== void 0 ? t3[e31].overloadTable[r3] = n3 : (t3[e31] = n3, t3[e31].argCount = r3);
  }, _n = (e31, t4, n3 = [], r3 = false) => {
    for (var i3 = 1; i3 < e31.length; ++i3) e31[i3] == "p" && (n3[i3 - 1] = BigInt(n3[i3 - 1]));
    var a3 = T2(t4)(...n3);
    function o3(t5) {
      return e31[0] == "p" ? Number(t5) : t5;
    }
    return o3(a3);
  }, vn = (e31, t4, n3 = false) => (...r3) => _n(e31, t4, r3, n3), X = (e31, t4, n3 = false) => {
    e31 = K2(e31);
    function r3() {
      return e31.includes("p") ? vn(e31, t4, n3) : T2(t4);
    }
    var i3 = r3();
    return typeof i3 != "function" && J2(`unknown function pointer with signature ${e31}: ${t4}`), i3;
  };
  class yn extends Error {
  }
  var bn = (e31) => {
    var t4 = yi(e31), n3 = K2(t4);
    return Q(t4), n3;
  }, xn = (e31, t4) => {
    var n3 = [], r3 = {};
    function i3(e32) {
      r3[e32] || Et2[e32] || (Dt2[e32] ? Dt2[e32].forEach(i3) : (n3.push(e32), r3[e32] = true));
    }
    throw t4.forEach(i3), new yn(`${e31}: ` + n3.map(bn).join([", "]));
  };
  function Sn(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3, f3) {
    e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), r3 = C2(r3), i3 = C2(i3), a3 = C2(a3), o3 = C2(o3), s3 = C2(s3), c3 = C2(c3), l3 = C2(l3), u3 = C2(u3), d3 = C2(d3), f3 = C2(f3), u3 = K2(u3), a3 = X(i3, a3), s3 && (s3 = X(o3, s3)), l3 && (l3 = X(c3, l3)), f3 = X(d3, f3);
    var p3 = en2(u3);
    Zt2(p3, function() {
      xn(`Cannot construct ${u3} due to unbound types`, [r3]);
    }), At2([
      e31,
      t4,
      n3
    ], r3 ? [r3] : [], (t5) => {
      var _a6;
      t5 = t5[0];
      var n4, i4;
      r3 ? (n4 = t5.registeredClass, i4 = n4.instancePrototype) : i4 = qt2.prototype;
      var o4 = Jt2(u3, function(...e32) {
        if (Object.getPrototypeOf(this) !== c4) throw new q2(`Use 'new' to construct ${u3}`);
        if (d4.constructor_body === void 0) throw new q2(`${u3} has no accessible constructor`);
        var t6 = d4.constructor_body[e32.length];
        if (t6 === void 0) throw new q2(`Tried to invoke ctor of ${u3} with invalid number of parameters (${e32.length}) - expected (${Object.keys(d4.constructor_body).toString()}) parameters instead!`);
        return t6.apply(this, e32);
      }), c4 = Object.create(i4, { constructor: { value: o4 } });
      o4.prototype = c4;
      var d4 = new tn2(u3, o4, c4, f3, n4, a3, s3, l3);
      d4.baseClass && ((_a6 = d4.baseClass).__derivedClasses ?? (_a6.__derivedClasses = []), d4.baseClass.__derivedClasses.push(d4));
      var m3 = new hn(u3, d4, true, false, false), h3 = new hn(u3 + "*", d4, false, false, false), g3 = new hn(u3 + " const*", d4, false, true, false);
      return Yt2[e31] = {
        pointerType: h3,
        constPointerType: g3
      }, gn(p3, o4), [
        m3,
        h3,
        g3
      ];
    });
  }
  var Cn = [], wn = [
    0,
    1,
    ,
    1,
    null,
    1,
    true,
    1,
    false,
    1
  ], Tn = [];
  function En(e31) {
    if (e31 = C2(e31), e31 > 9 && --wn[e31 + 1] === 0) {
      var t4 = wn[e31];
      wn[e31] = void 0;
      var n3 = Tn[e31];
      n3 && (Tn[e31] = void 0, n3(t4)), Cn.push(e31);
    }
  }
  var Z = {
    toValue: (e31) => (e31 || J2(`Cannot use deleted val. handle = ${e31}`), wn[e31]),
    toHandle: (e31) => {
      switch (e31) {
        case void 0:
          return 2;
        case null:
          return 4;
        case true:
          return 6;
        case false:
          return 8;
        default: {
          let t4 = Cn.pop() || wn.length;
          return wn[t4] = e31, wn[t4 + 1] = 1, t4;
        }
      }
    }
  }, Dn = {
    name: "emscripten::val",
    fromWireType: (e31) => {
      var t4 = Z.toValue(e31);
      return En(e31), t4;
    },
    toWireType: (e31, t4) => Z.toHandle(t4),
    readValueFromPointer: wt2,
    destructorFunction: null
  };
  function On(e31) {
    return e31 = C2(e31), Y2(e31, Dn);
  }
  var kn = (e31, t4, n3) => {
    switch (t4) {
      case 1:
        return n3 ? function(e32) {
          return this.fromWireType(b2[e32]);
        } : function(e32) {
          return this.fromWireType(F2[e32]);
        };
      case 2:
        return n3 ? function(e32) {
          return this.fromWireType(W2[e32 / 2]);
        } : function(e32) {
          return this.fromWireType(Mt2[e32 / 2]);
        };
      case 4:
        return n3 ? function(e32) {
          return this.fromWireType(z2[e32 / 4]);
        } : function(e32) {
          return this.fromWireType(B2[e32 / 4]);
        };
      default:
        throw TypeError(`invalid integer width (${t4}): ${e31}`);
    }
  };
  function An(e31) {
    return e31 ? e31 === 1 ? "number" : "string" : "object";
  }
  function jn(e31, n3, r3, i3, a3) {
    e31 = C2(e31), n3 = C2(n3), r3 = C2(r3), n3 = K2(n3);
    let o3 = An(a3);
    switch (o3) {
      case "object": {
        let t4 = function() {
        };
        t4.values = {}, Y2(e31, {
          name: n3,
          constructor: t4,
          valueType: o3,
          fromWireType: function(e32) {
            return this.constructor.values[e32];
          },
          toWireType: (e32, t5) => t5.value,
          readValueFromPointer: kn(n3, r3, i3),
          destructorFunction: null
        }), Zt2(n3, t4);
        break;
      }
      case "number":
        var s3 = {};
        Y2(e31, {
          name: n3,
          keysMap: s3,
          valueType: o3,
          fromWireType: (e32) => e32,
          toWireType: (e32, t4) => t4,
          readValueFromPointer: kn(n3, r3, i3),
          destructorFunction: null
        }), Zt2(n3, s3), delete t3[n3].argCount;
        break;
      case "string":
        var c3 = {}, l3 = {}, s3 = {};
        Y2(e31, {
          name: n3,
          valuesMap: c3,
          reverseMap: l3,
          keysMap: s3,
          valueType: o3,
          fromWireType: function(e32) {
            return this.reverseMap[e32];
          },
          toWireType: function(e32, t4) {
            return this.valuesMap[t4];
          },
          readValueFromPointer: kn(n3, r3, i3),
          destructorFunction: null
        }), Zt2(n3, s3), delete t3[n3].argCount;
    }
  }
  var Mn = (e31, t4) => {
    var n3 = Et2[e31];
    return n3 === void 0 && J2(`${t4} has unknown type ${bn(e31)}`), n3;
  };
  function Nn(e31, t4, n3) {
    e31 = C2(e31), t4 = C2(t4);
    var r3 = Mn(e31, "enum");
    switch (t4 = K2(t4), r3.valueType) {
      case "object":
        var i3 = r3.constructor, a3 = Object.create(r3.constructor.prototype, {
          value: { value: n3 },
          constructor: { value: Jt2(`${r3.name}_${t4}`, function() {
          }) }
        });
        i3.values[n3] = a3, i3[t4] = a3;
        break;
      case "number":
        r3.keysMap[t4] = n3;
        break;
      case "string":
        r3.valuesMap[t4] = n3, r3.reverseMap[n3] = t4, r3.keysMap[t4] = t4;
    }
  }
  var Pn, Fn, In = (e31, t4) => {
    switch (t4) {
      case 4:
        return function(e32) {
          return this.fromWireType(Pn[e32 / 4]);
        };
      case 8:
        return function(e32) {
          return this.fromWireType(Fn[e32 / 8]);
        };
      default:
        throw TypeError(`invalid float width (${t4}): ${e31}`);
    }
  }, Ln = function(e31, t4, n3) {
    e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), t4 = K2(t4), Y2(e31, {
      name: t4,
      fromWireType: (e32) => e32,
      toWireType: (e32, t5) => t5,
      readValueFromPointer: In(t4, n3),
      destructorFunction: null
    });
  };
  function Rn(e31) {
    for (var t4 = 1; t4 < e31.length; ++t4) if (e31[t4] !== null && e31[t4].destructorFunction === void 0) return true;
    return false;
  }
  var zn = {
    ftf: function(e31, t4, n3, r3, i3, a3, o3) {
      return function() {
        return a3(n3(r3));
      };
    },
    ftft: function(e31, t4, n3, r3, i3, a3, o3, s3, c3) {
      return function(e32) {
        var t5 = s3(null, e32), i4 = n3(r3, t5);
        return c3(t5), a3(i4);
      };
    },
    ftfn: function(e31, t4, n3, r3, i3, a3, o3, s3) {
      return function(e32) {
        return a3(n3(r3, s3(null, e32)));
      };
    },
    ftfnn: function(e31, t4, n3, r3, i3, a3, o3, s3, c3) {
      return function(e32, t5) {
        return a3(n3(r3, s3(null, e32), c3(null, t5)));
      };
    },
    fffn: function(e31, t4, n3, r3, i3, a3, o3, s3) {
      return function(e32) {
        n3(r3, s3(null, e32));
      };
    },
    ftfnnn: function(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
      return function(e32, t5, i4) {
        return a3(n3(r3, s3(null, e32), c3(null, t5), l3(null, i4)));
      };
    },
    ftfnt: function(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
      return function(e32, t5) {
        var i4 = s3(null, e32), o4 = c3(null, t5), u3 = n3(r3, i4, o4);
        return l3(o4), a3(u3);
      };
    }
  };
  function Bn(e31, t4, n3, r3) {
    let i3 = [
      t4 ? "t" : "f",
      n3 ? "t" : "f",
      r3 ? "t" : "f"
    ];
    for (let n4 = t4 ? 1 : 2; n4 < e31.length; ++n4) {
      let t5 = e31[n4], r4 = "";
      r4 = t5.destructorFunction === void 0 ? "u" : t5.destructorFunction === null ? "n" : "t", i3.push(r4);
    }
    return i3.join("");
  }
  function Vn(e31, t4, n3, r3, i3, a3) {
    var o3 = t4.length;
    o3 < 2 && J2("argTypes array size mismatch! Must at least get return value and receiver (this) types!");
    for (var s3 = t4[1] !== null && n3 !== null, c3 = Rn(t4), l3 = !t4[0].isVoid, u3 = t4[0], d3 = t4[1], f3 = [
      e31,
      J2,
      r3,
      i3,
      Ct2,
      u3.fromWireType.bind(u3),
      d3?.toWireType.bind(d3)
    ], p3 = 2; p3 < o3; ++p3) {
      var m3 = t4[p3];
      f3.push(m3.toWireType.bind(m3));
    }
    if (!c3) for (var p3 = s3 ? 1 : 2; p3 < t4.length; ++p3) t4[p3].destructorFunction !== null && f3.push(t4[p3].destructorFunction);
    return Jt2(e31, zn[Bn(t4, s3, l3, a3)](...f3));
  }
  var Hn = (e31, t4) => {
    for (var n3 = [], r3 = 0; r3 < e31; r3++) n3.push(Number(k2[(t4 + r3 * 8) / 8]));
    return n3;
  }, Un = (e31) => {
    e31 = e31.trim();
    let t4 = e31.indexOf("(");
    return t4 === -1 ? e31 : e31.slice(0, t4);
  };
  function Wn(e31, t4, n3, r3, i3, a3, o3, s3) {
    e31 = C2(e31), n3 = C2(n3), r3 = C2(r3), i3 = C2(i3), a3 = C2(a3);
    var c3 = Hn(t4, n3);
    e31 = K2(e31), e31 = Un(e31), i3 = X(r3, i3, o3), Zt2(e31, function() {
      xn(`Cannot call ${e31} due to unbound types`, c3);
    }, t4 - 1), At2([], c3, (n4) => {
      var r4 = [n4[0], null].concat(n4.slice(1));
      return gn(e31, Vn(e31, r4, null, i3, a3, o3), t4 - 1), [];
    });
  }
  var Gn = function(e31, t4, n3, r3, i3) {
    e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), t4 = K2(t4);
    let a3 = r3 === 0, o3 = (e32) => e32;
    if (a3) {
      var s3 = 32 - 8 * n3;
      o3 = (e32) => e32 << s3 >>> s3, i3 = o3(i3);
    }
    Y2(e31, {
      name: t4,
      fromWireType: o3,
      toWireType: (e32, t5) => t5,
      readValueFromPointer: Nt2(t4, n3, r3 !== 0),
      destructorFunction: null
    });
  };
  function Kn(e31, t4, n3) {
    e31 = C2(e31), n3 = C2(n3);
    var r3 = [
      Int8Array,
      Uint8Array,
      Int16Array,
      Uint16Array,
      Int32Array,
      Uint32Array,
      Float32Array,
      Float64Array,
      BigInt64Array,
      BigUint64Array
    ][t4];
    function i3(e32) {
      var t5 = Number(k2[e32 / 8]), n4 = Number(k2[(e32 + 8) / 8]);
      return new r3(b2.buffer, n4, t5);
    }
    n3 = K2(n3), Y2(e31, {
      name: n3,
      fromWireType: i3,
      readValueFromPointer: i3
    }, { ignoreDuplicateRegistrations: true });
  }
  function qn(e31, t4) {
    e31 = C2(e31), t4 = C2(t4), t4 = K2(t4);
    var n3 = true;
    Y2(e31, {
      name: t4,
      fromWireType(e32) {
        var t5 = Number(k2[e32 / 8]), r3 = e32 + 8, i3;
        if (n3) i3 = $e2(r3, t5, true);
        else {
          i3 = "";
          for (var a3 = 0; a3 < t5; ++a3) i3 += String.fromCharCode(F2[r3 + a3]);
        }
        return Q(e32), i3;
      },
      toWireType(e32, t5) {
        t5 instanceof ArrayBuffer && (t5 = new Uint8Array(t5));
        var r3, i3 = typeof t5 == "string";
        i3 || ArrayBuffer.isView(t5) && t5.BYTES_PER_ELEMENT == 1 || J2("Cannot pass non-string to std::string"), r3 = n3 && i3 ? N2(t5) : t5.length;
        var a3 = bi(8 + r3 + 1), o3 = a3 + 8;
        if (k2[a3 / 8] = BigInt(r3), i3) {
          if (n3) ct2(t5, o3, r3 + 1);
          else for (var s3 = 0; s3 < r3; ++s3) {
            var c3 = t5.charCodeAt(s3);
            c3 > 255 && (Q(a3), J2("String has UTF-16 code units that do not fit in 8 bits")), F2[o3 + s3] = c3;
          }
        } else F2.set(t5, o3);
        return e32 !== null && e32.push(Q, a3), a3;
      },
      readValueFromPointer: wt2,
      destructorFunction(e32) {
        Q(e32);
      }
    });
  }
  var Jn = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Yn = (e31, t4, n3) => {
    var r3 = e31 / 2, i3 = ke2(Mt2, r3, t4 / 2, n3);
    if (i3 - r3 > 16 && Jn) return Jn.decode(Mt2.subarray(r3, i3));
    for (var a3 = "", o3 = r3; o3 < i3; ++o3) {
      var s3 = Mt2[o3];
      a3 += String.fromCharCode(s3);
    }
    return a3;
  }, Xn = (e31, t4, n3 = 2147483647) => {
    if (n3 < 2) return 0;
    n3 -= 2;
    for (var r3 = t4, i3 = n3 < e31.length * 2 ? n3 / 2 : e31.length, a3 = 0; a3 < i3; ++a3) {
      var o3 = e31.charCodeAt(a3);
      W2[t4 / 2] = o3, t4 += 2;
    }
    return W2[t4 / 2] = 0, t4 - r3;
  }, Zn = (e31) => e31.length * 2, Qn = (e31, t4, n3) => {
    for (var r3 = "", i3 = e31 / 4, a3 = 0; !(a3 >= t4 / 4); a3++) {
      var o3 = B2[i3 + a3];
      if (!o3 && !n3) break;
      r3 += String.fromCodePoint(o3);
    }
    return r3;
  }, $n = (e31, t4, n3 = 2147483647) => {
    if (n3 < 4) return 0;
    for (var r3 = t4, i3 = r3 + n3 - 4, a3 = 0; a3 < e31.length; ++a3) {
      var o3 = e31.codePointAt(a3);
      if (o3 > 65535 && a3++, z2[t4 / 4] = o3, t4 += 4, t4 + 4 > i3) break;
    }
    return z2[t4 / 4] = 0, t4 - r3;
  }, er = (e31) => {
    for (var t4 = 0, n3 = 0; n3 < e31.length; ++n3) e31.codePointAt(n3) > 65535 && n3++, t4 += 4;
    return t4;
  };
  function tr(e31, t4, n3) {
    e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), n3 = K2(n3);
    var r3, i3, a3;
    t4 === 2 ? (r3 = Yn, i3 = Xn, a3 = Zn) : (r3 = Qn, i3 = $n, a3 = er), Y2(e31, {
      name: n3,
      fromWireType: (e32) => {
        var n4 = Number(k2[e32 / 8]), i4 = r3(e32 + 8, n4 * t4, true);
        return Q(e32), i4;
      },
      toWireType: (e32, r4) => {
        typeof r4 != "string" && J2(`Cannot pass non-string to C++ string type ${n3}`);
        var o3 = a3(r4), s3 = bi(8 + o3 + t4);
        return k2[s3 / 8] = BigInt(o3 / t4), i3(r4, s3 + 8, o3 + t4), e32 !== null && e32.push(Q, s3), s3;
      },
      readValueFromPointer: wt2,
      destructorFunction(e32) {
        Q(e32);
      }
    });
  }
  function nr(e31, t4, n3, r3, i3, a3) {
    e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), r3 = C2(r3), i3 = C2(i3), a3 = C2(a3), St2[e31] = {
      name: K2(t4),
      rawConstructor: X(n3, r3),
      rawDestructor: X(i3, a3),
      fields: []
    };
  }
  function rr(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
    e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), r3 = C2(r3), i3 = C2(i3), a3 = C2(a3), o3 = C2(o3), s3 = C2(s3), c3 = C2(c3), l3 = C2(l3), St2[e31].fields.push({
      fieldName: K2(t4),
      getterReturnType: n3,
      getter: X(r3, i3),
      getterContext: a3,
      setterArgumentType: o3,
      setter: X(s3, c3),
      setterContext: l3
    });
  }
  var ir = function(e31, t4) {
    e31 = C2(e31), t4 = C2(t4), t4 = K2(t4), Y2(e31, {
      isVoid: true,
      name: t4,
      fromWireType: () => void 0,
      toWireType: (e32, t5) => void 0
    });
  }, ar = () => {
  };
  function or(e31) {
    return e31 = C2(e31), e31 ? -52 : 0;
  }
  var sr = () => {
    throw new ee2();
  }, cr = [], lr = (e31) => {
    var t4 = cr.length;
    return cr.push(e31), t4;
  }, ur = (e31, t4) => {
    for (var n3 = Array(e31), r3 = 0; r3 < e31; ++r3) n3[r3] = Mn(Number(k2[(t4 + r3 * 8) / 8]), `parameter ${r3}`);
    return n3;
  }, dr = (e31, t4, n3) => {
    var r3 = [], i3 = e31(r3, n3);
    return r3.length && (k2[t4 / 8] = BigInt(Z.toHandle(r3))), i3;
  }, fr = {}, pr = (e31) => {
    var t4 = fr[e31];
    return t4 === void 0 ? K2(e31) : t4;
  }, mr = function(e31, t4, n3) {
    t4 = C2(t4);
    var r3 = (() => {
      var [r4, ...i3] = ur(e31, t4), a3 = r4.toWireType.bind(r4), o3 = i3.map((e32) => e32.readValueFromPointer.bind(e32));
      e31--;
      var s3 = Array(e31);
      return lr(Jt2(`methodCaller<(${i3.map((e32) => e32.name)}) => ${r4.name}>`, (t5, r5, i4, c3) => {
        for (var l3 = 0, u3 = 0; u3 < e31; ++u3) s3[u3] = o3[u3](c3 + l3), l3 += 16;
        var d3;
        switch (n3) {
          case 0:
            d3 = Z.toValue(t5).apply(null, s3);
            break;
          case 2:
            d3 = Reflect.construct(Z.toValue(t5), s3);
            break;
          case 3:
            d3 = s3[0];
            break;
          case 1:
            d3 = Z.toValue(t5)[pr(r5)](...s3);
        }
        return dr(a3, i4, d3);
      }));
    })();
    return BigInt(r3);
  };
  function hr(e31) {
    e31 = C2(e31), e31 > 9 && (wn[e31 + 1] += 1);
  }
  function gr(e31, t4, n3, r3, i3) {
    return e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), r3 = C2(r3), i3 = C2(i3), cr[e31](t4, n3, r3, i3);
  }
  var _r = () => BigInt(Z.toHandle([])), vr = (e31) => (e31 = C2(e31), BigInt(Z.toHandle(pr(e31)))), yr = () => BigInt(Z.toHandle({}));
  function br(e31) {
    e31 = C2(e31), Ct2(Z.toValue(e31)), En(e31);
  }
  function xr(e31, t4, n3) {
    e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), e31 = Z.toValue(e31), t4 = Z.toValue(t4), n3 = Z.toValue(n3), e31[t4] = n3;
  }
  function Sr(e31, t4) {
    e31 = C2(e31), t4 = C2(t4);
    var n3 = /* @__PURE__ */ new Date(e31 * 1e3);
    if (isNaN(n3.getTime())) return 1;
    z2[t4 / 4] = n3.getUTCSeconds(), z2[(t4 + 4) / 4] = n3.getUTCMinutes(), z2[(t4 + 8) / 4] = n3.getUTCHours(), z2[(t4 + 12) / 4] = n3.getUTCDate(), z2[(t4 + 16) / 4] = n3.getUTCMonth(), z2[(t4 + 20) / 4] = n3.getUTCFullYear() - 1900, z2[(t4 + 24) / 4] = n3.getUTCDay();
    var r3 = Date.UTC(n3.getUTCFullYear(), 0, 1, 0, 0, 0, 0), i3 = (n3.getTime() - r3) / 864e5 | 0;
    return z2[(t4 + 28) / 4] = i3, 0;
  }
  var Cr = (e31) => e31 % 4 == 0 && (e31 % 100 != 0 || e31 % 400 == 0), wr = [
    0,
    31,
    60,
    91,
    121,
    152,
    182,
    213,
    244,
    274,
    305,
    335
  ], Tr = [
    0,
    31,
    59,
    90,
    120,
    151,
    181,
    212,
    243,
    273,
    304,
    334
  ], Er = (e31) => (Cr(e31.getFullYear()) ? wr : Tr)[e31.getMonth()] + e31.getDate() - 1;
  function Dr(e31, t4) {
    e31 = C2(e31), t4 = C2(t4);
    var n3 = /* @__PURE__ */ new Date(e31 * 1e3);
    if (isNaN(n3.getTime())) return 1;
    z2[t4 / 4] = n3.getSeconds(), z2[(t4 + 4) / 4] = n3.getMinutes(), z2[(t4 + 8) / 4] = n3.getHours(), z2[(t4 + 12) / 4] = n3.getDate(), z2[(t4 + 16) / 4] = n3.getMonth(), z2[(t4 + 20) / 4] = n3.getFullYear() - 1900, z2[(t4 + 24) / 4] = n3.getDay();
    var r3 = Er(n3) | 0;
    z2[(t4 + 28) / 4] = r3, V2[(t4 + 40) / 8] = BigInt(-(n3.getTimezoneOffset() * 60));
    var i3 = new Date(n3.getFullYear(), 0, 1), a3 = new Date(n3.getFullYear(), 6, 1).getTimezoneOffset(), o3 = i3.getTimezoneOffset(), s3 = (a3 != o3 && n3.getTimezoneOffset() == Math.min(o3, a3)) | 0;
    return z2[(t4 + 32) / 4] = s3, 0;
  }
  var Or = function(e31) {
    e31 = C2(e31);
    var t4 = (() => {
      var t5 = new Date(z2[(e31 + 20) / 4] + 1900, z2[(e31 + 16) / 4], z2[(e31 + 12) / 4], z2[(e31 + 8) / 4], z2[(e31 + 4) / 4], z2[e31 / 4], 0);
      if (isNaN(t5.getTime())) return -1;
      var n3 = z2[(e31 + 32) / 4], r3 = t5.getTimezoneOffset(), i3 = new Date(t5.getFullYear(), 0, 1), a3 = new Date(t5.getFullYear(), 6, 1).getTimezoneOffset(), o3 = i3.getTimezoneOffset(), s3 = Math.min(o3, a3);
      if (n3 < 0) n3 = Number(a3 != o3 && s3 == r3);
      else if (n3 > 0 != (s3 == r3)) {
        var c3 = n3 > 0 ? s3 : Math.max(o3, a3);
        if (t5.setTime(t5.getTime() + (c3 - r3) * 6e4), isNaN(t5.getTime())) return -1;
      }
      z2[(e31 + 32) / 4] = n3, z2[(e31 + 24) / 4] = t5.getDay();
      var l3 = Er(t5) | 0;
      return z2[(e31 + 28) / 4] = l3, z2[e31 / 4] = t5.getSeconds(), z2[(e31 + 4) / 4] = t5.getMinutes(), z2[(e31 + 8) / 4] = t5.getHours(), z2[(e31 + 12) / 4] = t5.getDate(), z2[(e31 + 16) / 4] = t5.getMonth(), z2[(e31 + 20) / 4] = t5.getYear(), t5.getTime() / 1e3;
    })();
    return BigInt(t4);
  };
  function kr(e31, t4, n3, r3, i3, a3, o3) {
    e31 = C2(e31), i3 = C2(i3), a3 = C2(a3), o3 = C2(o3);
    try {
      var s3 = H2.getStreamFromFD(r3), c3 = R2.mmap(s3, e31, i3, t4, n3), l3 = c3.ptr;
      return z2[a3 / 4] = c3.allocated, k2[o3 / 8] = BigInt(l3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function Ar(e31, t4, n3, r3, i3, a3) {
    e31 = C2(e31), t4 = C2(t4), a3 = C2(a3);
    try {
      var o3 = H2.getStreamFromFD(i3);
      n3 & 2 && H2.doMsync(e31, o3, t4, r3, a3);
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  var jr = function(e31, t4, n3, r3) {
    e31 = C2(e31), t4 = C2(t4), n3 = C2(n3), r3 = C2(r3);
    var i3 = (/* @__PURE__ */ new Date()).getFullYear(), a3 = new Date(i3, 0, 1), o3 = new Date(i3, 6, 1), s3 = a3.getTimezoneOffset(), c3 = o3.getTimezoneOffset(), l3 = Math.max(s3, c3);
    k2[e31 / 8] = BigInt(l3 * 60), z2[t4 / 4] = Number(s3 != c3);
    var u3 = (e32) => {
      var t5 = e32 >= 0 ? "-" : "+", n4 = Math.abs(e32);
      return `UTC${t5}${String(Math.floor(n4 / 60)).padStart(2, "0")}${String(n4 % 60).padStart(2, "0")}`;
    }, d3 = u3(s3), f3 = u3(c3);
    c3 < s3 ? (ct2(d3, n3, 17), ct2(f3, r3, 17)) : (ct2(d3, r3, 17), ct2(f3, n3, 17));
  }, Mr = () => performance.now(), Nr = () => Date.now(), Pr = 1, Fr = (e31) => e31 >= 0 && e31 <= 3;
  function Ir(e31, t4, n3) {
    if (t4 = C2(t4), n3 = C2(n3), !Fr(e31)) return 28;
    var r3;
    if (e31 === 0) r3 = Nr();
    else if (Pr) r3 = Mr();
    else return 52;
    var i3 = Math.round(r3 * 1e3 * 1e3);
    return V2[n3 / 8] = BigInt(i3), 0;
  }
  var Lr = () => 17179869184, Rr = () => BigInt(Lr()), zr = (e31) => {
    var t4 = (e31 - ki.buffer.byteLength + 65535) / 65536 | 0;
    try {
      return ki.grow(BigInt(t4)), ne2(), 1;
    } catch {
    }
  };
  function Br(e31) {
    e31 = C2(e31);
    var t4 = F2.length, n3 = Lr();
    if (e31 > n3) return false;
    for (var r3 = 1; r3 <= 4; r3 *= 2) {
      var i3 = t4 * (1 + 0.2 / r3);
      if (i3 = Math.min(i3, e31 + 100663296), zr(Math.min(n3, Ie2(Math.max(e31, i3), 65536)))) return true;
    }
    return false;
  }
  var Vr = {}, Hr = () => i2, Ur = () => {
    if (!Ur.strings) {
      var e31 = {
        USER: "web_user",
        LOGNAME: "web_user",
        PATH: "/",
        PWD: "/",
        HOME: "/home/web_user",
        LANG: (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8",
        _: Hr()
      };
      for (var t4 in Vr) Vr[t4] === void 0 ? delete e31[t4] : e31[t4] = Vr[t4];
      var n3 = [];
      for (var t4 in e31) n3.push(`${t4}=${e31[t4]}`);
      Ur.strings = n3;
    }
    return Ur.strings;
  };
  function Wr(e31, t4) {
    e31 = C2(e31), t4 = C2(t4);
    var n3 = 0, r3 = 0;
    for (var i3 of Ur()) {
      var a3 = t4 + n3;
      k2[(e31 + r3) / 8] = BigInt(a3), n3 += ct2(i3, a3, Infinity) + 1, r3 += 8;
    }
    return 0;
  }
  function Gr(e31, t4) {
    e31 = C2(e31), t4 = C2(t4);
    var n3 = Ur();
    k2[e31 / 8] = BigInt(n3.length);
    var r3 = 0;
    for (var i3 of n3) r3 += N2(i3) + 1;
    return k2[t4 / 8] = BigInt(r3), 0;
  }
  var Kr = () => true, qr = (e31) => {
    Kr() || (m2 = true), a2(e31, new de2(e31));
  }, Jr = (e31, t4) => {
    qr(e31);
  };
  function Yr(e31) {
    try {
      var t4 = H2.getStreamFromFD(e31);
      return R2.close(t4), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  function Xr(e31, t4) {
    t4 = C2(t4);
    try {
      var n3 = 0, r3 = 0, i3 = 0, a3 = H2.getStreamFromFD(e31), o3 = a3.tty ? 2 : R2.isDir(a3.mode) ? 3 : R2.isLink(a3.mode) ? 7 : 4;
      return b2[t4] = o3, W2[(t4 + 2) / 2] = i3, V2[(t4 + 8) / 8] = BigInt(n3), V2[(t4 + 16) / 8] = BigInt(r3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  var Zr = (e31, t4, n3, r3) => {
    for (var i3 = 0, a3 = 0; a3 < n3; a3++) {
      var o3 = Number(k2[t4 / 8]), s3 = Number(k2[(t4 + 8) / 8]);
      t4 += 16;
      try {
        var c3 = R2.read(e31, b2, o3, s3, r3);
      } catch (e32) {
        if (i3 > 0 && e32 instanceof R2.ErrnoError && (e32.errno == 6 || e32.errno == 6)) break;
        throw e32;
      }
      if (c3 < 0) return -1;
      if (i3 += c3, c3 < s3) break;
      r3 !== void 0 && (r3 += c3);
    }
    return i3;
  };
  function Qr(e31, t4, n3, r3, i3) {
    t4 = C2(t4), n3 = C2(n3), r3 = C2(r3), i3 = C2(i3);
    try {
      if (isNaN(r3)) return 22;
      var a3 = Zr(H2.getStreamFromFD(e31), t4, n3, r3);
      return k2[i3 / 8] = BigInt(a3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  function $r(e31, t4, n3, r3) {
    t4 = C2(t4), n3 = C2(n3), r3 = C2(r3);
    try {
      var i3 = Zr(H2.getStreamFromFD(e31), t4, n3);
      return k2[r3 / 8] = BigInt(i3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  function ei(e31, t4, n3, r3) {
    t4 = C2(t4), r3 = C2(r3);
    try {
      if (isNaN(t4)) return 22;
      var i3 = H2.getStreamFromFD(e31);
      return R2.llseek(i3, t4, n3), V2[r3 / 8] = BigInt(i3.position), i3.getdents && !t4 && n3 === 0 && (i3.getdents = null), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  function ti(e31) {
    try {
      var t4 = H2.getStreamFromFD(e31);
      return t4.stream_ops?.fsync?.(t4);
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  var ni = (e31, t4, n3, r3) => {
    if (n3 == 1) return R2.write(e31, b2, Number(k2[t4 / 8]), Number(k2[(t4 + 8) / 8]), r3);
    for (var i3 = 0, a3 = 0, o3 = t4; a3 < n3; a3++, o3 += 16) i3 += Number(k2[(o3 + 8) / 8]);
    for (var s3 = new Uint8Array(i3), c3 = 0, a3 = 0; a3 < n3; a3++, t4 += 16) {
      var l3 = Number(k2[t4 / 8]), u3 = Number(k2[(t4 + 8) / 8]);
      s3.set(F2.subarray(l3, l3 + u3), c3), c3 += u3;
    }
    return R2.write(e31, s3, 0, i3, r3);
  };
  function ri(e31, t4, n3, r3) {
    t4 = C2(t4), n3 = C2(n3), r3 = C2(r3);
    try {
      var i3 = ni(H2.getStreamFromFD(e31), t4, n3);
      return k2[r3 / 8] = BigInt(i3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  function ii(e31) {
    return e31 = C2(e31), e31;
  }
  function ai(e31, t4) {
    return e31 = C2(e31), t4 = C2(t4), De2(F2.subarray(e31, e31 + t4));
  }
  var oi = (e31, t4) => {
    if (si) for (var n3 = e31; n3 < e31 + t4; n3++) {
      var r3 = T2(n3);
      r3 && si.set(r3, n3);
    }
  }, si, ci = (e31) => (si || (si = /* @__PURE__ */ new WeakMap(), oi(0, Number(Ai.length))), si.get(e31) || 0), li = [], ui = () => li.length ? li.pop() : Ai.grow(1n), di = (e31, t4) => {
    Ai.set(BigInt(e31), t4), w2[e31] = Ai.get(BigInt(e31));
  }, fi = (e31) => {
    let t4 = e31.length;
    return [
      t4 % 128 | 128,
      t4 >> 7,
      ...e31
    ];
  }, pi = {
    i: 127,
    p: 126,
    j: 126,
    f: 125,
    d: 124,
    e: 111
  }, mi = (e31) => fi(Array.from(e31, (e32) => pi[e32])), hi = (e31, t4) => {
    var n3 = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, ...fi([
      1,
      96,
      ...mi(t4.slice(1)),
      ...mi(t4[0] === "v" ? "" : t4[0])
    ]), 2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0), r3 = new WebAssembly.Module(n3);
    return new WebAssembly.Instance(r3, { e: { f: e31 } }).exports.f;
  }, gi = (e31, t4) => {
    var n3 = ci(e31);
    if (n3) return n3;
    var r3 = ui();
    try {
      di(r3, e31);
    } catch (n4) {
      if (!(n4 instanceof TypeError)) throw n4;
      di(r3, hi(e31, t4));
    }
    return si.set(e31, r3), r3;
  };
  function _i(e31, t4 = "i8") {
    switch (t4.endsWith("*") && (t4 = "*"), t4) {
      case "i1":
        return b2[e31];
      case "i8":
        return b2[e31];
      case "i16":
        return W2[e31 / 2];
      case "i32":
        return z2[e31 / 4];
      case "i64":
        return V2[e31 / 8];
      case "float":
        return Pn[e31 / 4];
      case "double":
        return Fn[e31 / 8];
      case "*":
        return Number(k2[e31 / 8]);
      default:
        v2(`invalid type for getValue: ${t4}`);
    }
  }
  function vi(e31, t4, n3 = "i8") {
    switch (n3.endsWith("*") && (n3 = "*"), n3) {
      case "i1":
        b2[e31] = t4;
        break;
      case "i8":
        b2[e31] = t4;
        break;
      case "i16":
        W2[e31 / 2] = t4;
        break;
      case "i32":
        z2[e31 / 4] = t4;
        break;
      case "i64":
        V2[e31 / 8] = BigInt(t4);
        break;
      case "float":
        Pn[e31 / 4] = t4;
        break;
      case "double":
        Fn[e31 / 8] = t4;
        break;
      case "*":
        k2[e31 / 8] = BigInt(t4);
        break;
      default:
        v2(`invalid type for setValue: ${n3}`);
    }
  }
  R2.createPreloadedFile = Qe2, R2.preloadFile = Ze2, R2.staticInit(), Kt2(), mn(), t3.wasmBinary && (p2 = t3.wasmBinary), t3.addFunction = gi, t3.setValue = vi, t3.getValue = _i, t3.UTF8ToString = $e2, t3.stringToUTF8 = ct2, t3.lengthBytesUTF8 = N2, t3.FS = R2;
  var yi, bi, Q, xi, $, Si, Ci, wi, Ti, Ei, Di, Oi, ki, Ai;
  function ji(e31) {
    yi = e31.$b, t3._MagickColor_Create = e31.ac, t3._MagickColor_Dispose = e31.bc, t3._MagickColor_Count_Get = e31.cc, t3._MagickColor_Red_Get = e31.dc, t3._MagickColor_Red_Set = e31.ec, t3._MagickColor_Green_Get = e31.fc, t3._MagickColor_Green_Set = e31.gc, t3._MagickColor_Blue_Get = e31.hc, t3._MagickColor_Blue_Set = e31.ic, t3._MagickColor_Alpha_Get = e31.jc, t3._MagickColor_Alpha_Set = e31.kc, t3._MagickColor_Black_Get = e31.lc, t3._MagickColor_Black_Set = e31.mc, t3._MagickColor_IsCMYK_Get = e31.nc, t3._MagickColor_IsCMYK_Set = e31.oc, t3._MagickColor_Clone = e31.pc, t3._MagickColor_FuzzyEquals = e31.qc, t3._MagickColor_Initialize = e31.rc, t3._MagickColorCollection_Create = e31.tc, t3._MagickColorCollection_Dispose = e31.uc, t3._MagickColorCollection_Get = e31.vc, t3._MagickColorCollection_Set = e31.wc, t3._DrawingWand_Create = e31.xc, t3._DrawingWand_Dispose = e31.yc, t3._DrawingWand_Affine = e31.zc, t3._DrawingWand_Alpha = e31.Ac, t3._DrawingWand_Arc = e31.Bc, t3._DrawingWand_Bezier = e31.Cc, t3._DrawingWand_BorderColor = e31.Dc, t3._DrawingWand_Circle = e31.Ec, t3._DrawingWand_ClipPath = e31.Fc, t3._DrawingWand_ClipRule = e31.Gc, t3._DrawingWand_ClipUnits = e31.Hc, t3._DrawingWand_Color = e31.Ic, t3._DrawingWand_Composite = e31.Jc, t3._DrawingWand_Density = e31.Kc, t3._DrawingWand_Ellipse = e31.Lc, t3._DrawingWand_FillColor = e31.Mc, t3._DrawingWand_FillOpacity = e31.Nc, t3._DrawingWand_FillPatternUrl = e31.Oc, t3._DrawingWand_FillRule = e31.Pc, t3._DrawingWand_Font = e31.Qc, t3._DrawingWand_FontFamily = e31.Rc, t3._DrawingWand_FontPointSize = e31.Sc, t3._DrawingWand_FontTypeMetrics = e31.Tc, t3._TypeMetric_Create = e31.Uc, t3._DrawingWand_Gravity = e31.Vc, t3._DrawingWand_Line = e31.Wc, t3._DrawingWand_PathArcAbs = e31.Xc, t3._DrawingWand_PathArcRel = e31.Yc, t3._DrawingWand_PathClose = e31.Zc, t3._DrawingWand_PathCurveToAbs = e31._c, t3._DrawingWand_PathCurveToRel = e31.$c, t3._DrawingWand_PathFinish = e31.ad, t3._DrawingWand_PathLineToAbs = e31.bd, t3._DrawingWand_PathLineToHorizontalAbs = e31.cd, t3._DrawingWand_PathLineToHorizontalRel = e31.dd, t3._DrawingWand_PathLineToRel = e31.ed, t3._DrawingWand_PathLineToVerticalAbs = e31.fd, t3._DrawingWand_PathLineToVerticalRel = e31.gd, t3._DrawingWand_PathMoveToAbs = e31.hd, t3._DrawingWand_PathMoveToRel = e31.id, t3._DrawingWand_PathQuadraticCurveToAbs = e31.jd, t3._DrawingWand_PathQuadraticCurveToRel = e31.kd, t3._DrawingWand_PathSmoothCurveToAbs = e31.ld, t3._DrawingWand_PathSmoothCurveToRel = e31.md, t3._DrawingWand_PathSmoothQuadraticCurveToAbs = e31.nd, t3._DrawingWand_PathSmoothQuadraticCurveToRel = e31.od, t3._DrawingWand_PathStart = e31.pd, t3._DrawingWand_Point = e31.qd, t3._DrawingWand_Polygon = e31.rd, t3._DrawingWand_Polyline = e31.sd, t3._DrawingWand_PopClipPath = e31.td, t3._DrawingWand_PopGraphicContext = e31.ud, t3._DrawingWand_PopPattern = e31.vd, t3._DrawingWand_PushClipPath = e31.wd, t3._DrawingWand_PushGraphicContext = e31.xd, t3._DrawingWand_PushPattern = e31.yd, t3._DrawingWand_Rectangle = e31.zd, t3._DrawingWand_Render = e31.Ad, t3._DrawingWand_Rotation = e31.Bd, t3._DrawingWand_RoundRectangle = e31.Cd, t3._DrawingWand_Scaling = e31.Dd, t3._DrawingWand_SkewX = e31.Ed, t3._DrawingWand_SkewY = e31.Fd, t3._DrawingWand_StrokeAntialias = e31.Gd, t3._DrawingWand_StrokeColor = e31.Hd, t3._DrawingWand_StrokeDashArray = e31.Id, t3._DrawingWand_StrokeDashOffset = e31.Jd, t3._DrawingWand_StrokeLineCap = e31.Kd, t3._DrawingWand_StrokeLineJoin = e31.Ld, t3._DrawingWand_StrokeMiterLimit = e31.Md, t3._DrawingWand_StrokeOpacity = e31.Nd, t3._DrawingWand_StrokePatternUrl = e31.Od, t3._DrawingWand_StrokeWidth = e31.Pd, t3._DrawingWand_Text = e31.Qd, t3._DrawingWand_TextAlignment = e31.Rd, t3._DrawingWand_TextAntialias = e31.Sd, t3._DrawingWand_TextDecoration = e31.Td, t3._DrawingWand_TextDirection = e31.Ud, t3._DrawingWand_TextEncoding = e31.Vd, t3._DrawingWand_TextInterlineSpacing = e31.Wd, t3._DrawingWand_TextInterwordSpacing = e31.Xd, t3._DrawingWand_TextKerning = e31.Yd, t3._DrawingWand_TextUnderColor = e31.Zd, t3._DrawingWand_Translation = e31._d, t3._DrawingWand_Viewbox = e31.$d, t3._MagickExceptionHelper_Description = e31.ae, t3._MagickExceptionHelper_Dispose = e31.be, t3._MagickExceptionHelper_Related = e31.ce, t3._MagickExceptionHelper_RelatedCount = e31.de, t3._MagickExceptionHelper_Message = e31.ee, t3._MagickExceptionHelper_Severity = e31.fe, t3._PdfInfo_PageCount = e31.ge, t3._Environment_Initialize = e31.he, t3._Environment_GetEnv = e31.ie, t3._Environment_SetEnv = e31.je, t3._MagickMemory_Relinquish = e31.ke, t3._Magick_Delegates_Get = e31.le, t3._Magick_Features_Get = e31.me, t3._Magick_ImageMagickVersion_Get = e31.ne, t3._Magick_GetFonts = e31.oe, t3._Magick_GetFontFamily = e31.pe, t3._Magick_GetFontName = e31.qe, t3._Magick_GetWindowsResource = e31.re, t3._Magick_DisposeFonts = e31.se, t3._Magick_ResetRandomSeed = e31.te, t3._Magick_SetDefaultFontFile = e31.ue, t3._Magick_SetRandomSeed = e31.ve, t3._Magick_SetLogDelegate = e31.we, t3._Magick_SetLogEvents = e31.xe, t3._MagickFormatInfo_CreateList = e31.ye, t3._MagickFormatInfo_DisposeList = e31.ze, t3._MagickFormatInfo_CanReadMultithreaded_Get = e31.Ae, t3._MagickFormatInfo_CanWriteMultithreaded_Get = e31.Be, t3._MagickFormatInfo_Description_Get = e31.Ce, t3._MagickFormatInfo_Format_Get = e31.De, t3._MagickFormatInfo_MimeType_Get = e31.Ee, t3._MagickFormatInfo_Module_Get = e31.Fe, t3._MagickFormatInfo_SupportsMultipleFrames_Get = e31.Ge, t3._MagickFormatInfo_SupportsReading_Get = e31.He, t3._MagickFormatInfo_SupportsWriting_Get = e31.Ie, t3._MagickFormatInfo_Version_Get = e31.Je, t3._MagickFormatInfo_GetInfo = e31.Ke, t3._MagickFormatInfo_GetInfoByName = e31.Le, t3._MagickFormatInfo_GetInfoWithBlob = e31.Me, t3._MagickFormatInfo_Unregister = e31.Ne, t3._MagickImage_Create = e31.Oe, t3._MagickImage_Dispose = e31.Pe, t3._MagickImage_AnimationDelay_Get = e31.Qe, t3._MagickImage_AnimationDelay_Set = e31.Re, t3._MagickImage_AnimationIterations_Get = e31.Se, t3._MagickImage_AnimationIterations_Set = e31.Te, t3._MagickImage_AnimationTicksPerSecond_Get = e31.Ue, t3._MagickImage_AnimationTicksPerSecond_Set = e31.Ve, t3._MagickImage_BackgroundColor_Get = e31.We, t3._MagickImage_BackgroundColor_Set = e31.Xe, t3._MagickImage_BaseHeight_Get = e31.Ye, t3._MagickImage_BaseWidth_Get = e31.Ze, t3._MagickImage_BlackPointCompensation_Get = e31._e, t3._MagickImage_BlackPointCompensation_Set = e31.$e, t3._MagickImage_BorderColor_Get = e31.af, t3._MagickImage_BorderColor_Set = e31.bf, t3._MagickImage_BoundingBox_Get = e31.cf, t3._MagickRectangle_Create = e31.df, t3._MagickImage_ChannelCount_Get = e31.ef, t3._MagickImage_ChromaBlue_Get = e31.ff, t3._PrimaryInfo_Create = e31.gf, t3._MagickImage_ChromaBlue_Set = e31.hf, t3._MagickImage_ChromaGreen_Get = e31.jf, t3._MagickImage_ChromaGreen_Set = e31.kf, t3._MagickImage_ChromaRed_Get = e31.lf, t3._MagickImage_ChromaRed_Set = e31.mf, t3._MagickImage_ChromaWhite_Get = e31.nf, t3._MagickImage_ChromaWhite_Set = e31.of, t3._MagickImage_ClassType_Get = e31.pf, t3._MagickImage_ClassType_Set = e31.qf, t3._QuantizeSettings_Create = e31.rf, t3._QuantizeSettings_Dispose = e31.sf, t3._MagickImage_ColorFuzz_Get = e31.tf, t3._MagickImage_ColorFuzz_Set = e31.uf, t3._MagickImage_ColormapSize_Get = e31.vf, t3._MagickImage_ColormapSize_Set = e31.wf, t3._MagickImage_ColorSpace_Get = e31.xf, t3._MagickImage_ColorSpace_Set = e31.yf, t3._MagickImage_ColorType_Get = e31.zf, t3._MagickImage_ColorType_Set = e31.Af, t3._MagickImage_Compose_Get = e31.Bf, t3._MagickImage_Compose_Set = e31.Cf, t3._MagickImage_Compression_Get = e31.Df, t3._MagickImage_Compression_Set = e31.Ef, t3._MagickImage_Depth_Get = e31.Ff, t3._MagickImage_Depth_Set = e31.Gf, t3._MagickImage_EncodingGeometry_Get = e31.Hf, t3._MagickImage_Endian_Get = e31.If, t3._MagickImage_Endian_Set = e31.Jf, t3._MagickImage_FileName_Get = e31.Kf, t3._MagickImage_FileName_Set = e31.Lf, t3._MagickImage_FilterType_Get = e31.Mf, t3._MagickImage_FilterType_Set = e31.Nf, t3._MagickImage_Format_Get = e31.Of, t3._MagickImage_Format_Set = e31.Pf, t3._MagickImage_Gamma_Get = e31.Qf, t3._MagickImage_GifDisposeMethod_Get = e31.Rf, t3._MagickImage_GifDisposeMethod_Set = e31.Sf, t3._MagickImage_HasAlpha_Get = e31.Tf, t3._MagickImage_HasAlpha_Set = e31.Uf, t3._MagickImage_Height_Get = e31.Vf, t3._MagickImage_Interlace_Get = e31.Wf, t3._MagickImage_Interlace_Set = e31.Xf, t3._MagickImage_Interpolate_Get = e31.Yf, t3._MagickImage_Interpolate_Set = e31.Zf, t3._MagickImage_IsOpaque_Get = e31._f, t3._MagickImage_MatteColor_Get = e31.$f, t3._MagickImage_MatteColor_Set = e31.ag, t3._MagickImage_MeanErrorPerPixel_Get = e31.bg, t3._MagickImage_MetaChannelCount_Get = e31.cg, t3._MagickImage_MetaChannelCount_Set = e31.dg, t3._MagickImage_NormalizedMaximumError_Get = e31.eg, t3._MagickImage_NormalizedMeanError_Get = e31.fg, t3._MagickImage_Orientation_Get = e31.gg, t3._MagickImage_Orientation_Set = e31.hg, t3._MagickImage_Page_Get = e31.ig, t3._MagickImage_Page_Set = e31.jg, t3._MagickImage_Quality_Get = e31.kg, t3._MagickImage_Quality_Set = e31.lg, t3._MagickImage_RenderingIntent_Get = e31.mg, t3._MagickImage_RenderingIntent_Set = e31.ng, t3._MagickImage_ResolutionUnits_Get = e31.og, t3._MagickImage_ResolutionUnits_Set = e31.pg, t3._MagickImage_ResolutionX_Get = e31.qg, t3._MagickImage_ResolutionX_Set = e31.rg, t3._MagickImage_ResolutionY_Get = e31.sg, t3._MagickImage_ResolutionY_Set = e31.tg, t3._MagickImage_Signature_Get = e31.ug, t3._MagickImage_TotalColors_Get = e31.vg, t3._MagickImage_VirtualPixelMethod_Get = e31.wg, t3._MagickImage_VirtualPixelMethod_Set = e31.xg, t3._MagickImage_Width_Get = e31.yg, t3._MagickImage_AdaptiveBlur = e31.zg, t3._MagickImage_AdaptiveResize = e31.Ag, t3._MagickImage_AdaptiveSharpen = e31.Bg, t3._MagickImage_AdaptiveThreshold = e31.Cg, t3._MagickImage_AddNoise = e31.Dg, t3._MagickImage_AffineTransform = e31.Eg, t3._MagickImage_Annotate = e31.Fg, t3._MagickImage_AutoGamma = e31.Gg, t3._MagickImage_AutoLevel = e31.Hg, t3._MagickImage_AutoOrient = e31.Ig, t3._MagickImage_AutoThreshold = e31.Jg, t3._MagickImage_BilateralBlur = e31.Kg, t3._MagickImage_BlackThreshold = e31.Lg, t3._MagickImage_BlueShift = e31.Mg, t3._MagickImage_Blur = e31.Ng, t3._MagickImage_Border = e31.Og, t3._MagickImage_BrightnessContrast = e31.Pg, t3._MagickImage_CannyEdge = e31.Qg, t3._MagickImage_ChannelOffset = e31.Rg, t3._MagickImage_Charcoal = e31.Sg, t3._MagickImage_Chop = e31.Tg, t3._MagickImage_Clahe = e31.Ug, t3._MagickImage_Clamp = e31.Vg, t3._MagickImage_ClipPath = e31.Wg, t3._MagickImage_Clone = e31.Xg, t3._MagickImage_CloneArea = e31.Yg, t3._MagickImage_Clut = e31.Zg, t3._MagickImage_ColorDecisionList = e31._g, t3._MagickImage_Colorize = e31.$g, t3._MagickImage_ColorMatrix = e31.ah, t3._MagickImage_ColorThreshold = e31.bh, t3._MagickImage_Compare = e31.ch, t3._MagickImage_CompareDistortion = e31.dh, t3._MagickImage_Composite = e31.eh, t3._MagickImage_CompositeGravity = e31.fh, t3._MagickImage_ConnectedComponents = e31.gh, t3._MagickImage_Contrast = e31.hh, t3._MagickImage_ContrastStretch = e31.ih, t3._MagickImage_ConvexHull = e31.jh, t3._MagickImage_Convolve = e31.kh, t3._MagickImage_CopyPixels = e31.lh, t3._MagickImage_Crop = e31.mh, t3._MagickImage_CropToTiles = e31.nh, t3._MagickImage_CycleColormap = e31.oh, t3._MagickImage_Decipher = e31.ph, t3._MagickImage_Deskew = e31.qh, t3._MagickImage_Despeckle = e31.rh, t3._MagickImage_DetermineBitDepth = e31.sh, t3._MagickImage_DetermineColorType = e31.th, t3._MagickImage_Distort = e31.uh, t3._MagickImage_Edge = e31.vh, t3._MagickImage_Emboss = e31.wh, t3._MagickImage_Encipher = e31.xh, t3._MagickImage_Enhance = e31.yh, t3._MagickImage_Equalize = e31.zh, t3._MagickImage_Equals = e31.Ah, t3._MagickImage_EvaluateFunction = e31.Bh, t3._MagickImage_EvaluateGeometry = e31.Ch, t3._MagickImage_EvaluateOperator = e31.Dh, t3._MagickImage_Extent = e31.Eh, t3._MagickImage_Flip = e31.Fh, t3._MagickImage_FloodFill = e31.Gh, t3._MagickImage_Flop = e31.Hh, t3._MagickImage_FontTypeMetrics = e31.Ih, t3._MagickImage_FormatExpression = e31.Jh, t3._MagickImage_Frame = e31.Kh, t3._MagickImage_Fx = e31.Lh, t3._MagickImage_GammaCorrect = e31.Mh, t3._MagickImage_GaussianBlur = e31.Nh, t3._MagickImage_GetArtifact = e31.Oh, t3._MagickImage_GetAttribute = e31.Ph, t3._MagickImage_GetColormapColor = e31.Qh, t3._MagickImage_GetNext = e31.Rh, t3._MagickImage_GetNextArtifactName = e31.Sh, t3._MagickImage_GetNextAttributeName = e31.Th, t3._MagickImage_GetNextProfileName = e31.Uh, t3._MagickImage_GetProfile = e31.Vh, t3._MagickImage_GetReadMask = e31.Wh, t3._MagickImage_GetWriteMask = e31.Xh, t3._MagickImage_Grayscale = e31.Yh, t3._MagickImage_HaldClut = e31.Zh, t3._MagickImage_HasChannel = e31._h, t3._MagickImage_HasProfile = e31.$h, t3._MagickImage_Histogram = e31.ai, t3._MagickImage_HoughLine = e31.bi, t3._MagickImage_Implode = e31.ci, t3._MagickImage_ImportIndexedPixels = e31.di, t3._MagickImage_ImportPixels = e31.ei, t3._MagickImage_Integral = e31.fi, t3._MagickImage_InterpolativeResize = e31.gi, t3._MagickImage_InverseLevel = e31.hi, t3._MagickImage_Kmeans = e31.ii, t3._MagickImage_Kuwahara = e31.ji, t3._MagickImage_Level = e31.ki, t3._MagickImage_LevelColors = e31.li, t3._MagickImage_LinearStretch = e31.mi, t3._MagickImage_LiquidRescale = e31.ni, t3._MagickImage_LocalContrast = e31.oi, t3._MagickImage_Magnify = e31.pi, t3._MagickImage_MeanShift = e31.qi, t3._MagickImage_Minify = e31.ri, t3._MagickImage_MinimumBoundingBox = e31.si, t3._MagickImage_Modulate = e31.ti, t3._MagickImage_Moments = e31.ui, t3._MagickImage_Morphology = e31.vi, t3._MagickImage_MotionBlur = e31.wi, t3._MagickImage_Negate = e31.xi, t3._MagickImage_Normalize = e31.yi, t3._MagickImage_OilPaint = e31.zi, t3._MagickImage_Opaque = e31.Ai, t3._MagickImage_OrderedDither = e31.Bi, t3._MagickImage_Perceptible = e31.Ci, t3._MagickImage_PerceptualHash = e31.Di, t3._MagickImage_Quantize = e31.Ei, t3._MagickImage_Polaroid = e31.Fi, t3._MagickImage_Posterize = e31.Gi, t3._MagickImage_RaiseOrLower = e31.Hi, t3._MagickImage_RandomThreshold = e31.Ii, t3._MagickImage_RangeThreshold = e31.Ji, t3._MagickImage_ReadBlob = e31.Ki, t3._MagickImage_ReadFile = e31.Li, t3._MagickImage_ReadPixels = e31.Mi, t3._MagickImage_ReadStream = e31.Ni, t3._MagickImage_RegionMask = e31.Oi, t3._MagickImage_Remap = e31.Pi, t3._MagickImage_RemoveArtifact = e31.Qi, t3._MagickImage_RemoveAttribute = e31.Ri, t3._MagickImage_RemoveProfile = e31.Si, t3._MagickImage_ResetArtifactIterator = e31.Ti, t3._MagickImage_ResetAttributeIterator = e31.Ui, t3._MagickImage_ResetProfileIterator = e31.Vi, t3._MagickImage_Resample = e31.Wi, t3._MagickImage_Resize = e31.Xi, t3._MagickImage_Roll = e31.Yi, t3._MagickImage_Rotate = e31.Zi, t3._MagickImage_RotationalBlur = e31._i, t3._MagickImage_Sample = e31.$i, t3._MagickImage_Scale = e31.aj, t3._MagickImage_Segment = e31.bj, t3._MagickImage_SelectiveBlur = e31.cj, t3._MagickImage_Separate = e31.dj, t3._MagickImage_SepiaTone = e31.ej, t3._MagickImage_SetAlpha = e31.fj, t3._MagickImage_SetArtifact = e31.gj, t3._MagickImage_SetAttribute = e31.hj, t3._MagickImage_SetBitDepth = e31.ij, t3._MagickImage_SetClientData = e31.jj, t3._MagickImage_SetColormapColor = e31.kj, t3._MagickImage_SetColorMetric = e31.lj, t3._MagickImage_SetNext = e31.mj, t3._MagickImage_SetProfile = e31.nj, t3._MagickImage_SetProgressDelegate = e31.oj, t3._MagickImage_SetReadMask = e31.pj, t3._MagickImage_SetWriteMask = e31.qj, t3._MagickImage_Shade = e31.rj, t3._MagickImage_Shadow = e31.sj, t3._MagickImage_Sharpen = e31.tj, t3._MagickImage_Shave = e31.uj, t3._MagickImage_Shear = e31.vj, t3._MagickImage_SigmoidalContrast = e31.wj, t3._MagickImage_SparseColor = e31.xj, t3._MagickImage_Spread = e31.yj, t3._MagickImage_Sketch = e31.zj, t3._MagickImage_Solarize = e31.Aj, t3._MagickImage_SortPixels = e31.Bj, t3._MagickImage_Splice = e31.Cj, t3._MagickImage_Statistic = e31.Dj, t3._MagickImage_Statistics = e31.Ej, t3._MagickImage_Stegano = e31.Fj, t3._MagickImage_Stereo = e31.Gj, t3._MagickImage_Strip = e31.Hj, t3._MagickImage_SubImageSearch = e31.Ij, t3._MagickImage_Swirl = e31.Jj, t3._MagickImage_Texture = e31.Kj, t3._MagickImage_Threshold = e31.Lj, t3._MagickImage_Thumbnail = e31.Mj, t3._MagickImage_Tint = e31.Nj, t3._MagickImage_Transparent = e31.Oj, t3._MagickImage_TransparentChroma = e31.Pj, t3._MagickImage_Transpose = e31.Qj, t3._MagickImage_Transverse = e31.Rj, t3._MagickImage_Trim = e31.Sj, t3._MagickImage_UniqueColors = e31.Tj, t3._MagickImage_UnsharpMask = e31.Uj, t3._MagickImage_Vignette = e31.Vj, t3._MagickImage_Wave = e31.Wj, t3._MagickImage_WaveletDenoise = e31.Xj, t3._MagickImage_WhiteBalance = e31.Yj, t3._MagickImage_WhiteThreshold = e31.Zj, t3._MagickImage_WriteBlob = e31._j, t3._MagickImage_WriteFile = e31.$j, t3._MagickImage_WriteStream = e31.ak, t3._MagickImageCollection_Append = e31.bk, t3._MagickImageCollection_Coalesce = e31.ck, t3._MagickImageCollection_Combine = e31.dk, t3._MagickImageCollection_Complex = e31.ek, t3._MagickImageCollection_Deconstruct = e31.fk, t3._MagickImageCollection_Dispose = e31.gk, t3._MagickImageCollection_Evaluate = e31.hk, t3._MagickImageCollection_Fx = e31.ik, t3._MagickImageCollection_Merge = e31.jk, t3._MagickImageCollection_Montage = e31.kk, t3._MagickImageCollection_Morph = e31.lk, t3._MagickImageCollection_Optimize = e31.mk, t3._MagickImageCollection_OptimizePlus = e31.nk, t3._MagickImageCollection_OptimizeTransparency = e31.ok, t3._MagickImageCollection_Polynomial = e31.pk, t3._MagickImageCollection_Quantize = e31.qk, t3._MagickImageCollection_ReadBlob = e31.rk, t3._MagickImageCollection_ReadFile = e31.sk, t3._MagickImageCollection_ReadStream = e31.tk, t3._MagickImageCollection_Remap = e31.uk, t3._MagickImageCollection_Smush = e31.vk, t3._MagickImageCollection_WriteFile = e31.wk, t3._MagickImageCollection_WriteStream = e31.xk, t3._DoubleMatrix_Create = e31.yk, t3._DoubleMatrix_Dispose = e31.zk, t3._OpenCL_GetDevices = e31.Ak, t3._OpenCL_GetDevice = e31.Bk, t3._OpenCL_GetEnabled = e31.Ck, t3._OpenCL_SetEnabled = e31.Dk, t3._OpenCLDevice_DeviceType_Get = e31.Ek, t3._OpenCLDevice_BenchmarkScore_Get = e31.Fk, t3._OpenCLDevice_IsEnabled_Get = e31.Gk, t3._OpenCLDevice_IsEnabled_Set = e31.Hk, t3._OpenCLDevice_Name_Get = e31.Ik, t3._OpenCLDevice_Version_Get = e31.Jk, t3._OpenCLDevice_GetKernelProfileRecords = e31.Kk, t3._OpenCLDevice_GetKernelProfileRecord = e31.Lk, t3._OpenCLDevice_SetProfileKernels = e31.Mk, t3._OpenCLKernelProfileRecord_Count_Get = e31.Nk, t3._OpenCLKernelProfileRecord_Name_Get = e31.Ok, t3._OpenCLKernelProfileRecord_MaximumDuration_Get = e31.Pk, t3._OpenCLKernelProfileRecord_MinimumDuration_Get = e31.Qk, t3._OpenCLKernelProfileRecord_TotalDuration_Get = e31.Rk, t3._JpegOptimizer_CompressFile = e31.Sk, t3._JpegOptimizer_CompressStream = e31.Tk, bi = t3._malloc = e31.Uk, Q = t3._free = e31.Vk, t3._PixelCollection_Create = e31.Wk, t3._PixelCollection_Dispose = e31.Xk, t3._PixelCollection_GetArea = e31.Yk, t3._PixelCollection_GetReadOnlyArea = e31.Zk, t3._PixelCollection_SetArea = e31._k, t3._PixelCollection_ToByteArray = e31.$k, t3._PixelCollection_ToShortArray = e31.al, t3._Quantum_Depth_Get = e31.bl, t3._Quantum_Max_Get = e31.cl, t3._ResourceLimits_Area_Get = e31.dl, t3._ResourceLimits_Area_Set = e31.el, t3._ResourceLimits_Disk_Get = e31.fl, t3._ResourceLimits_Disk_Set = e31.gl, t3._ResourceLimits_Height_Get = e31.hl, t3._ResourceLimits_Height_Set = e31.il, t3._ResourceLimits_ListLength_Get = e31.jl, t3._ResourceLimits_ListLength_Set = e31.kl, t3._ResourceLimits_MaxMemoryRequest_Get = e31.ll, t3._ResourceLimits_MaxMemoryRequest_Set = e31.ml, t3._ResourceLimits_MaxProfileSize_Get = e31.nl, t3._ResourceLimits_MaxProfileSize_Set = e31.ol, t3._ResourceLimits_Memory_Get = e31.pl, t3._ResourceLimits_Memory_Set = e31.ql, t3._ResourceLimits_Thread_Get = e31.rl, t3._ResourceLimits_Thread_Set = e31.sl, t3._ResourceLimits_Throttle_Get = e31.tl, t3._ResourceLimits_Throttle_Set = e31.ul, t3._ResourceLimits_Time_Get = e31.vl, t3._ResourceLimits_Time_Set = e31.wl, t3._ResourceLimits_Width_Get = e31.xl, t3._ResourceLimits_Width_Set = e31.yl, t3._ResourceLimits_LimitMemory = e31.zl, t3._ResourceLimits_TrimMemory = e31.Al, t3._DrawingSettings_Create = e31.Bl, t3._DrawingSettings_Dispose = e31.Cl, t3._DrawingSettings_BorderColor_Get = e31.Dl, t3._DrawingSettings_BorderColor_Set = e31.El, t3._DrawingSettings_FillColor_Get = e31.Fl, t3._DrawingSettings_FillColor_Set = e31.Gl, t3._DrawingSettings_FillRule_Get = e31.Hl, t3._DrawingSettings_FillRule_Set = e31.Il, t3._DrawingSettings_Font_Get = e31.Jl, t3._DrawingSettings_Font_Set = e31.Kl, t3._DrawingSettings_FontFamily_Get = e31.Ll, t3._DrawingSettings_FontFamily_Set = e31.Ml, t3._DrawingSettings_FontPointsize_Get = e31.Nl, t3._DrawingSettings_FontPointsize_Set = e31.Ol, t3._DrawingSettings_FontStyle_Get = e31.Pl, t3._DrawingSettings_FontStyle_Set = e31.Ql, t3._DrawingSettings_FontWeight_Get = e31.Rl, t3._DrawingSettings_FontWeight_Set = e31.Sl, t3._DrawingSettings_StrokeAntiAlias_Get = e31.Tl, t3._DrawingSettings_StrokeAntiAlias_Set = e31.Ul, t3._DrawingSettings_StrokeColor_Get = e31.Vl, t3._DrawingSettings_StrokeColor_Set = e31.Wl, t3._DrawingSettings_StrokeDashOffset_Get = e31.Xl, t3._DrawingSettings_StrokeDashOffset_Set = e31.Yl, t3._DrawingSettings_StrokeLineCap_Get = e31.Zl, t3._DrawingSettings_StrokeLineCap_Set = e31._l, t3._DrawingSettings_StrokeLineJoin_Get = e31.$l, t3._DrawingSettings_StrokeLineJoin_Set = e31.am, t3._DrawingSettings_StrokeMiterLimit_Get = e31.bm, t3._DrawingSettings_StrokeMiterLimit_Set = e31.cm, t3._DrawingSettings_StrokeWidth_Get = e31.dm, t3._DrawingSettings_StrokeWidth_Set = e31.em, t3._DrawingSettings_TextAntiAlias_Get = e31.fm, t3._DrawingSettings_TextAntiAlias_Set = e31.gm, t3._DrawingSettings_TextDirection_Get = e31.hm, t3._DrawingSettings_TextDirection_Set = e31.im, t3._DrawingSettings_TextEncoding_Get = e31.jm, t3._DrawingSettings_TextEncoding_Set = e31.km, t3._DrawingSettings_TextGravity_Get = e31.lm, t3._DrawingSettings_TextGravity_Set = e31.mm, t3._DrawingSettings_TextInterlineSpacing_Get = e31.nm, t3._DrawingSettings_TextInterlineSpacing_Set = e31.om, t3._DrawingSettings_TextInterwordSpacing_Get = e31.pm, t3._DrawingSettings_TextInterwordSpacing_Set = e31.qm, t3._DrawingSettings_TextKerning_Get = e31.rm, t3._DrawingSettings_TextKerning_Set = e31.sm, t3._DrawingSettings_TextUnderColor_Get = e31.tm, t3._DrawingSettings_TextUnderColor_Set = e31.um, t3._DrawingSettings_SetAffine = e31.vm, t3._DrawingSettings_SetFillPattern = e31.wm, t3._DrawingSettings_SetStrokeDashArray = e31.xm, t3._DrawingSettings_SetStrokePattern = e31.ym, t3._DrawingSettings_SetText = e31.zm, t3._MagickSettings_Create = e31.Am, t3._MagickSettings_Dispose = e31.Bm, t3._MagickSettings_AntiAlias_Get = e31.Cm, t3._MagickSettings_AntiAlias_Set = e31.Dm, t3._MagickSettings_BackgroundColor_Get = e31.Em, t3._MagickSettings_BackgroundColor_Set = e31.Fm, t3._MagickSettings_ColorSpace_Get = e31.Gm, t3._MagickSettings_ColorSpace_Set = e31.Hm, t3._MagickSettings_ColorType_Get = e31.Im, t3._MagickSettings_ColorType_Set = e31.Jm, t3._MagickSettings_Compression_Get = e31.Km, t3._MagickSettings_Compression_Set = e31.Lm, t3._MagickSettings_Debug_Get = e31.Mm, t3._MagickSettings_Debug_Set = e31.Nm, t3._MagickSettings_Density_Get = e31.Om, t3._MagickSettings_Density_Set = e31.Pm, t3._MagickSettings_Depth_Get = e31.Qm, t3._MagickSettings_Depth_Set = e31.Rm, t3._MagickSettings_Endian_Get = e31.Sm, t3._MagickSettings_Endian_Set = e31.Tm, t3._MagickSettings_Extract_Get = e31.Um, t3._MagickSettings_Extract_Set = e31.Vm, t3._MagickSettings_Format_Get = e31.Wm, t3._MagickSettings_Format_Set = e31.Xm, t3._MagickSettings_FontPointsize_Get = e31.Ym, t3._MagickSettings_FontPointsize_Set = e31.Zm, t3._MagickSettings_Interlace_Get = e31._m, t3._MagickSettings_Interlace_Set = e31.$m, t3._MagickSettings_Monochrome_Get = e31.an, t3._MagickSettings_Monochrome_Set = e31.bn, t3._MagickSettings_Verbose_Get = e31.cn, t3._MagickSettings_Verbose_Set = e31.dn, t3._MagickSettings_SetColorFuzz = e31.en, t3._MagickSettings_SetFileName = e31.fn, t3._MagickSettings_SetFont = e31.gn, t3._MagickSettings_SetNumberScenes = e31.hn, t3._MagickSettings_SetOption = e31.jn, t3._MagickSettings_SetPage = e31.kn, t3._MagickSettings_SetPing = e31.ln, t3._MagickSettings_SetQuality = e31.mn, t3._MagickSettings_SetScenes = e31.nn, t3._MagickSettings_SetScene = e31.on, t3._MagickSettings_SetSize = e31.pn, t3._MontageSettings_Create = e31.qn, t3._MontageSettings_Dispose = e31.rn, t3._MontageSettings_SetBackgroundColor = e31.sn, t3._MontageSettings_SetBorderColor = e31.tn, t3._MontageSettings_SetBorderWidth = e31.un, t3._MontageSettings_SetFillColor = e31.vn, t3._MontageSettings_SetFont = e31.wn, t3._MontageSettings_SetFontPointsize = e31.xn, t3._MontageSettings_SetFrameGeometry = e31.yn, t3._MontageSettings_SetGeometry = e31.zn, t3._MontageSettings_SetGravity = e31.An, t3._MontageSettings_SetShadow = e31.Bn, t3._MontageSettings_SetStrokeColor = e31.Cn, t3._MontageSettings_SetTextureFileName = e31.Dn, t3._MontageSettings_SetTileGeometry = e31.En, t3._MontageSettings_SetTitle = e31.Fn, t3._QuantizeSettings_SetColors = e31.Gn, t3._QuantizeSettings_SetColorSpace = e31.Hn, t3._QuantizeSettings_SetDitherMethod = e31.In, t3._QuantizeSettings_SetMeasureErrors = e31.Jn, t3._QuantizeSettings_SetTreeDepth = e31.Kn, t3._ChannelMoments_Centroid_Get = e31.Ln, t3._ChannelMoments_EllipseAngle_Get = e31.Mn, t3._ChannelMoments_EllipseAxis_Get = e31.Nn, t3._ChannelMoments_EllipseEccentricity_Get = e31.On, t3._ChannelMoments_EllipseIntensity_Get = e31.Pn, t3._ChannelMoments_GetHuInvariants = e31.Qn, t3._ChannelPerceptualHash_GetHuPhash = e31.Rn, t3._ChannelStatistics_Depth_Get = e31.Sn, t3._ChannelStatistics_Entropy_Get = e31.Tn, t3._ChannelStatistics_Kurtosis_Get = e31.Un, t3._ChannelStatistics_Maximum_Get = e31.Vn, t3._ChannelStatistics_Mean_Get = e31.Wn, t3._ChannelStatistics_Minimum_Get = e31.Xn, t3._ChannelStatistics_Skewness_Get = e31.Yn, t3._ChannelStatistics_StandardDeviation_Get = e31.Zn, t3._Moments_DisposeList = e31._n, t3._Moments_GetInstance = e31.$n, t3._PerceptualHash_DisposeList = e31.ao, t3._PerceptualHash_GetInstance = e31.bo, t3._Statistics_DisposeList = e31.co, t3._Statistics_GetInstance = e31.eo, t3._ConnectedComponent_DisposeList = e31.fo, t3._ConnectedComponent_GetArea = e31.go, t3._ConnectedComponent_GetCentroid = e31.ho, t3._ConnectedComponent_GetColor = e31.io, t3._ConnectedComponent_GetHeight = e31.jo, t3._ConnectedComponent_GetId = e31.ko, t3._ConnectedComponent_GetWidth = e31.lo, t3._ConnectedComponent_GetX = e31.mo, t3._ConnectedComponent_GetY = e31.no, t3._ConnectedComponent_GetInstance = e31.oo, t3._MagickGeometry_Create = e31.po, t3._MagickGeometry_Dispose = e31.qo, t3._MagickGeometry_X_Get = e31.ro, t3._MagickGeometry_Y_Get = e31.so, t3._MagickGeometry_Width_Get = e31.to, t3._MagickGeometry_Height_Get = e31.uo, t3._MagickGeometry_Initialize = e31.vo, t3._MagickRectangle_Dispose = e31.wo, t3._MagickRectangle_X_Get = e31.xo, t3._MagickRectangle_X_Set = e31.yo, t3._MagickRectangle_Y_Get = e31.zo, t3._MagickRectangle_Y_Set = e31.Ao, t3._MagickRectangle_Width_Get = e31.Bo, t3._MagickRectangle_Width_Set = e31.Co, t3._MagickRectangle_Height_Get = e31.Do, t3._MagickRectangle_Height_Set = e31.Eo, t3._MagickRectangle_FromPageSize = e31.Fo, t3._OffsetInfo_Create = e31.Go, t3._OffsetInfo_Dispose = e31.Ho, t3._OffsetInfo_SetX = e31.Io, t3._OffsetInfo_SetY = e31.Jo, t3._PointInfo_X_Get = e31.Ko, t3._PointInfo_Y_Get = e31.Lo, t3._PointInfoCollection_Create = e31.Mo, t3._PointInfoCollection_Dispose = e31.No, t3._PointInfoCollection_GetX = e31.Oo, t3._PointInfoCollection_GetY = e31.Po, t3._PointInfoCollection_Set = e31.Qo, t3._PrimaryInfo_Dispose = e31.Ro, t3._PrimaryInfo_X_Get = e31.So, t3._PrimaryInfo_X_Set = e31.To, t3._PrimaryInfo_Y_Get = e31.Uo, t3._PrimaryInfo_Y_Set = e31.Vo, t3._PrimaryInfo_Z_Get = e31.Wo, t3._PrimaryInfo_Z_Set = e31.Xo, t3._StringInfo_Length_Get = e31.Yo, t3._StringInfo_Datum_Get = e31.Zo, t3._TypeMetric_Dispose = e31._o, t3._TypeMetric_Ascent_Get = e31.$o, t3._TypeMetric_Descent_Get = e31.ap, t3._TypeMetric_MaxHorizontalAdvance_Get = e31.bp, t3._TypeMetric_TextHeight_Get = e31.cp, t3._TypeMetric_TextWidth_Get = e31.dp, t3._TypeMetric_UnderlinePosition_Get = e31.ep, t3._TypeMetric_UnderlineThickness_Get = e31.fp, xi = e31.gp, $ = e31.hp, Si = e31.ip, Ci = e31.jp, wi = e31.kp, Ti = e31.lp, Ei = e31.mp, Di = e31.np, Oi = e31.op, ki = e31.Zb, Ai = e31.sc;
  }
  var Mi = {
    wb: me2,
    A: he2,
    E: ge2,
    e: ye2,
    k: be2,
    La: xe2,
    va: Se2,
    a: Ce2,
    mb: we2,
    i: Te2,
    Rb: U2,
    Pb: et2,
    Sb: tt2,
    zb: nt2,
    Ob: rt2,
    ua: ot2,
    Nb: st2,
    Ib: lt2,
    vb: ut2,
    Vb: dt2,
    Kb: ft2,
    Lb: pt2,
    sa: mt2,
    ub: ht2,
    sb: gt2,
    tb: _t2,
    Mb: vt2,
    rb: yt2,
    Ha: bt2,
    Tb: xt2,
    $a: G2,
    aa: Pt2,
    Ya: Ft2,
    na: Sn,
    Wa: On,
    O: jn,
    h: Nn,
    xa: Ln,
    w: Wn,
    V: Gn,
    D: Kn,
    Xa: qn,
    ka: tr,
    ab: nr,
    ma: rr,
    Za: ir,
    xb: ar,
    pb: or,
    nb: sr,
    H: mr,
    C: En,
    _a: hr,
    G: gr,
    la: _r,
    Q: vr,
    ba: yr,
    F: br,
    N: xr,
    Cb: Sr,
    Db: Dr,
    Eb: Or,
    Ab: kr,
    Bb: Ar,
    Fb: jr,
    Qb: Ir,
    Ja: Nr,
    qb: Rr,
    ra: Mr,
    ob: Br,
    Wb: Wr,
    Xb: Gr,
    X: Jr,
    _: Yr,
    Ia: Xr,
    yb: Qr,
    Ka: $r,
    Gb: ei,
    Jb: ti,
    ta: ri,
    ib: aa,
    Ea: Ya,
    Fa: Ja,
    hb: sa,
    Ca: na,
    b: Qi,
    c: Ri,
    p: Fi,
    ja: Na,
    Ua: ka,
    J: $i,
    g: Ii,
    v: Wi,
    Ra: Fa,
    qa: Ki,
    ga: Qa,
    t: ea,
    n: Xi,
    z: Ji,
    fb: pa,
    gb: fa,
    Qa: La,
    B: Zi,
    M: da,
    Sa: Pa,
    d: Li,
    Yb: Wa,
    W: Pi,
    j: Gi,
    jb: qi,
    q: oa,
    kb: Ka,
    lb: Ga,
    S: ia,
    K: Sa,
    r: ta,
    T: Za,
    y: Yi,
    Ga: qa,
    Aa: la,
    o: Ma,
    fa: eo,
    Ba: ra,
    oa: Ea,
    Da: $a,
    l: zi,
    s: Ui,
    L: Hi,
    Y: Oa,
    ia: Ia,
    x: Ni,
    I: Vi,
    da: ca,
    ha: Ua,
    m: ja,
    f: Bi,
    za: ma,
    ya: ha,
    P: ba,
    ca: ya,
    eb: ga,
    Ma: Ha,
    db: Ca,
    Ta: Aa,
    u: ua,
    Z: _a5,
    $: Ra,
    pa: va,
    cb: wa,
    Oa: Ba,
    ea: to,
    Na: Va,
    R: xa,
    Pa: za,
    bb: Ta,
    Va: Da,
    U: Xa,
    wa: ii,
    Ub: qr,
    Hb: ai
  };
  function Ni(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Pi(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Fi(e31, t4, n3) {
    var r3 = S2();
    try {
      return T2(Number(e31))(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ii(e31, t4, n3) {
    var r3 = S2();
    try {
      return T2(Number(e31))(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Li(e31, t4) {
    var n3 = S2();
    try {
      return T2(Number(e31))(t4);
    } catch (e32) {
      if (x2(n3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Ri(e31, t4) {
    var n3 = S2();
    try {
      return T2(Number(e31))(t4);
    } catch (e32) {
      if (x2(n3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function zi(e31, t4) {
    var n3 = S2();
    try {
      T2(Number(e31))(t4);
    } catch (e32) {
      if (x2(n3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Bi(e31, t4, n3) {
    var r3 = S2();
    try {
      T2(Number(e31))(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Vi(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Hi(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ui(e31, t4, n3) {
    var r3 = S2();
    try {
      T2(Number(e31))(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Wi(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Gi(e31, t4, n3) {
    var r3 = S2();
    try {
      return T2(Number(e31))(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Ki(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function qi(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Ji(e31, t4, n3, r3, i3, a3, o3, s3, c3) {
    var l3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3);
    } catch (e32) {
      if (x2(l3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Yi(e31, t4, n3, r3, i3, a3, o3) {
    var s3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3);
    } catch (e32) {
      if (x2(s3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Xi(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Zi(e31) {
    var t4 = S2();
    try {
      return T2(Number(e31))();
    } catch (e32) {
      if (x2(t4), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Qi(e31, t4, n3, r3, i3, a3, o3) {
    var s3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3);
    } catch (e32) {
      if (x2(s3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function $i(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ea(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ta(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function na(e31, t4, n3) {
    var r3 = S2();
    try {
      return T2(Number(e31))(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ra(e31, t4, n3) {
    var r3 = S2();
    try {
      T2(Number(e31))(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ia(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function aa(e31, t4, n3) {
    var r3 = S2();
    try {
      return T2(Number(e31))(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function oa(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function sa(e31, t4) {
    var n3 = S2();
    try {
      return T2(Number(e31))(t4);
    } catch (e32) {
      if (x2(n3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ca(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function la(e31, t4, n3, r3, i3, a3, o3, s3) {
    var c3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3);
    } catch (e32) {
      if (x2(c3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function ua(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function da(e31, t4) {
    var n3 = S2();
    try {
      return T2(Number(e31))(t4);
    } catch (e32) {
      if (x2(n3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function fa(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
    var u3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3);
    } catch (e32) {
      if (x2(u3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function pa(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ma(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ha(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3) {
    var d3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3);
    } catch (e32) {
      if (x2(d3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ga(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function _a5(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function va(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ya(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ba(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function xa(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Sa(e31, t4, n3, r3, i3, a3, o3) {
    var s3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3);
    } catch (e32) {
      if (x2(s3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Ca(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
    var u3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3);
    } catch (e32) {
      if (x2(u3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function wa(e31, t4, n3, r3, i3, a3, o3) {
    var s3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3);
    } catch (e32) {
      if (x2(s3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ta(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ea(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Da(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
    var u3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3);
    } catch (e32) {
      if (x2(u3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Oa(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ka(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Aa(e31, t4, n3, r3, i3, a3, o3, s3) {
    var c3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3);
    } catch (e32) {
      if (x2(c3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ja(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ma(e31) {
    var t4 = S2();
    try {
      T2(Number(e31))();
    } catch (e32) {
      if (x2(t4), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Na(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Pa(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3) {
    var f3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3);
    } catch (e32) {
      if (x2(f3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Fa(e31, t4, n3, r3, i3, a3, o3, s3) {
    var c3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3);
    } catch (e32) {
      if (x2(c3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ia(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function La(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3) {
    var d3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3);
    } catch (e32) {
      if (x2(d3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ra(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function za(e31, t4, n3, r3, i3, a3, o3, s3) {
    var c3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3);
    } catch (e32) {
      if (x2(c3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ba(e31, t4, n3, r3, i3, a3, o3, s3, c3) {
    var l3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3);
    } catch (e32) {
      if (x2(l3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Va(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3) {
    var f3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3);
    } catch (e32) {
      if (x2(f3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ha(e31, t4, n3, r3, i3, a3, o3) {
    var s3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3);
    } catch (e32) {
      if (x2(s3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ua(e31, t4, n3, r3, i3, a3, o3) {
    var s3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3);
    } catch (e32) {
      if (x2(s3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Wa(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Ga(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Ka(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function qa(e31, t4, n3, r3, i3, a3, o3, s3) {
    var c3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3);
    } catch (e32) {
      if (x2(c3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Ja(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ya(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Xa(e31, t4, n3, r3, i3, a3, o3, s3) {
    var c3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3);
    } catch (e32) {
      if (x2(c3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Za(e31, t4, n3, r3, i3, a3, o3) {
    var s3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3);
    } catch (e32) {
      if (x2(s3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Qa(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3) {
    var f3 = S2();
    try {
      return T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3);
    } catch (e32) {
      if (x2(f3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function $a(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3) {
    var d3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3);
    } catch (e32) {
      if (x2(d3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function eo(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3) {
    var d3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3);
    } catch (e32) {
      if (x2(d3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function to(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3, f3, p3, m3, h3) {
    var ee3 = S2();
    try {
      T2(Number(e31))(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3, f3, p3, m3, h3);
    } catch (e32) {
      if (x2(ee3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function no(e31) {
    e31 = Object.assign({}, e31);
    var t4 = (e32) => (t5) => Number(e32(BigInt(t5))), n3 = (e32) => (t5) => e32(BigInt(t5));
    return e31.$b = t4(e31.$b), e31.Uk = t4(e31.Uk), e31.Vk = n3(e31.Vk), e31.gp = /* @__PURE__ */ ((e32) => (t5, n4) => Number(e32(BigInt(t5), BigInt(n4))))(e31.gp), e31.hp = /* @__PURE__ */ ((e32) => (t5, n4) => e32(BigInt(t5), n4))(e31.hp), e31.jp = n3(e31.jp), e31._emscripten_stack_alloc = t4(e31._emscripten_stack_alloc), e31.kp = /* @__PURE__ */ ((e32) => () => Number(e32()))(e31.kp), e31.lp = n3(e31.lp), e31.mp = n3(e31.mp), e31.np = /* @__PURE__ */ ((e32) => (t5, n4, r3) => e32(BigInt(t5), BigInt(n4), BigInt(r3)))(e31.np), e31.op = t4(e31.op), e31;
  }
  async function ro() {
    Ge2 && await We2(), !m2 && re2();
  }
  var io = await y2();
  return await ro(), t3;
}
async function V(e30 = {}) {
  var t3 = e30, n2 = !!globalThis.window, r2 = !!globalThis.WorkerGlobalScope;
  globalThis.process?.versions?.node && globalThis.process?.type, globalThis.crypto && globalThis.crypto.getRandomValues || (globalThis.crypto = { getRandomValues: (e31) => {
    for (let t4 = 0; t4 < e31.length; t4++) e31[t4] = Math.random() * 256 | 0;
  } }), t3._CastToSize = (e31) => e31, t3._NullPointer = 0, t3._PointerSize = 4;
  var i2 = "./this.program", a2 = (e31, t4) => {
    throw t4;
  }, o2 = {}.url, s2 = "";
  function c2(e31) {
    return t3.locateFile ? t3.locateFile(e31, s2) : s2 + e31;
  }
  var l2, u2;
  if (n2 || r2) {
    try {
      s2 = new URL(".", o2).href;
    } catch {
    }
    r2 && (u2 = (e31) => {
      var t4 = new XMLHttpRequest();
      return t4.open("GET", e31, false), t4.responseType = "arraybuffer", t4.send(null), new Uint8Array(t4.response);
    }), l2 = async (e31) => {
      if (h2(e31)) return new Promise((t5, n3) => {
        var r3 = new XMLHttpRequest();
        r3.open("GET", e31, true), r3.responseType = "arraybuffer", r3.onload = () => {
          r3.status == 200 || r3.status == 0 && r3.response ? t5(r3.response) : n3(r3.status);
        }, r3.onerror = n3, r3.send(null);
      });
      var t4 = await fetch(e31, { credentials: "same-origin" });
      if (t4.ok) return t4.arrayBuffer();
      throw Error(t4.status + " : " + t4.url);
    };
  }
  var d2 = console.log.bind(console), f2 = console.error.bind(console), p2, m2 = false, h2 = (e31) => e31.startsWith("file://");
  class g2 {
  }
  class ee2 extends g2 {
  }
  class _2 extends g2 {
    constructor(e31) {
      super(), this.excPtr = e31;
    }
  }
  function te2() {
    return ki.buffer;
  }
  function ne2() {
    if (!b2?.buffer?.resizable) {
      var e31 = te2();
      b2 = new Int8Array(e31), at2 = new Int16Array(e31), t3.HEAPU8 = F2 = new Uint8Array(e31), Y2 = new Uint16Array(e31), z2 = new Int32Array(e31), k2 = new Uint32Array(e31), Pn = new Float32Array(e31), Fn = new Float64Array(e31), B2 = new BigInt64Array(e31), Mt2 = new BigUint64Array(e31);
    }
  }
  function re2() {
    !t3.noFSInit && !R2.initialized && R2.init(), P2.init(), Sa.qb(), R2.ignorePermissions = false;
  }
  function v2(e31) {
    throw e31 = `Aborted(${e31})`, f2(e31), m2 = true, e31 += ". Build with -sASSERTIONS for more info.", new WebAssembly.RuntimeError(e31);
  }
  var ie2;
  function ae2() {
    return t3.locateFile ? c2("magick.wasm") : new URL("data:text/plain;base64,").href;
  }
  function oe2(e31) {
    if (e31 == ie2 && p2) return new Uint8Array(p2);
    if (u2) return u2(e31);
    throw "both async and sync fetching of the wasm failed";
  }
  async function se2(e31) {
    if (!p2) try {
      var t4 = await l2(e31);
      return new Uint8Array(t4);
    } catch {
    }
    return oe2(e31);
  }
  async function ce2(e31, t4) {
    try {
      var n3 = await se2(e31);
      return await WebAssembly.instantiate(n3, t4);
    } catch (e32) {
      f2(`failed to asynchronously prepare wasm: ${e32}`), v2(e32);
    }
  }
  async function le2(e31, t4, n3) {
    if (!e31 && !h2(t4)) try {
      var r3 = fetch(t4, { credentials: "same-origin" });
      return await WebAssembly.instantiateStreaming(r3, n3);
    } catch (e32) {
      f2(`wasm streaming compile failed: ${e32}`), f2("falling back to ArrayBuffer instantiation");
    }
    return ce2(t4, n3);
  }
  function ue2() {
    return { a: Mi };
  }
  async function y2() {
    function e31(e32) {
      return Sa = e32.exports, Sa = ba(Sa), ji(Sa), ne2(), Sa;
    }
    function n3(t4) {
      return e31(t4.instance);
    }
    var r3 = ue2(), i3 = t3.instantiateWasm;
    return i3 ? new Promise((t4) => {
      i3(r3, (n4) => t4(e31(n4)));
    }) : (ie2 ?? (ie2 = ae2()), n3(await le2(p2, ie2, r3)));
  }
  class de2 {
    constructor(e31) {
      __publicField(this, "name", "ExitStatus");
      this.message = `Program terminated with exit(${e31})`, this.status = e31;
    }
  }
  var b2, x2 = (e31) => Ci(e31), S2 = () => wi(), fe2 = 9007199254740992, pe2 = -9007199254740992, C2 = (e31) => e31 < pe2 || e31 > fe2 ? NaN : Number(e31), w2 = [], T2 = (e31) => {
    var t4 = w2[e31];
    return t4 || (w2[e31] = t4 = Ai.get(e31)), t4;
  };
  function me2(e31, t4) {
    return e31 >>>= 0, T2(e31)(t4);
  }
  var E2 = [], D2 = 0;
  function he2(e31) {
    e31 >>>= 0;
    var t4 = new _e2(e31);
    return t4.get_caught() || (t4.set_caught(true), D2--), t4.set_rethrown(false), E2.push(t4), Oi(e31);
  }
  var O2 = null, ge2 = () => {
    $(0, 0);
    var e31 = E2.pop();
    Ti(e31.excPtr), O2 = null;
  }, k2;
  class _e2 {
    constructor(e31) {
      this.excPtr = e31, this.ptr = e31 - 24;
    }
    set_type(e31) {
      k2[this.ptr + 4 >>> 2 >>> 0] = e31;
    }
    get_type() {
      return k2[this.ptr + 4 >>> 2 >>> 0];
    }
    set_destructor(e31) {
      k2[this.ptr + 8 >>> 2 >>> 0] = e31;
    }
    get_destructor() {
      return k2[this.ptr + 8 >>> 2 >>> 0];
    }
    set_caught(e31) {
      e31 = +!!e31, b2[this.ptr + 12 >>> 0] = e31;
    }
    get_caught() {
      return b2[this.ptr + 12 >>> 0] != 0;
    }
    set_rethrown(e31) {
      e31 = +!!e31, b2[this.ptr + 13 >>> 0] = e31;
    }
    get_rethrown() {
      return b2[this.ptr + 13 >>> 0] != 0;
    }
    init(e31, t4) {
      this.set_adjusted_ptr(0), this.set_type(e31), this.set_destructor(t4);
    }
    set_adjusted_ptr(e31) {
      k2[this.ptr + 16 >>> 2 >>> 0] = e31;
    }
    get_adjusted_ptr() {
      return k2[this.ptr + 16 >>> 2 >>> 0];
    }
  }
  var A2 = (e31) => Si(e31), ve2 = (e31) => {
    var t4 = O2?.excPtr;
    if (!t4) return A2(0), 0;
    var n3 = new _e2(t4);
    n3.set_adjusted_ptr(t4);
    var r3 = n3.get_type();
    if (!r3) return A2(0), t4;
    for (var i3 of e31) {
      if (!i3 || i3 === r3) break;
      var a3 = n3.ptr + 16;
      if (Di(i3, r3, a3)) return A2(i3), t4;
    }
    return A2(r3), t4;
  };
  function ye2() {
    return ve2([]);
  }
  function be2(e31) {
    return e31 >>>= 0, ve2([e31]);
  }
  function xe2(e31, t4, n3) {
    return e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, ve2([
      e31,
      t4,
      n3
    ]);
  }
  var Se2 = () => {
    E2.length || v2("no exception to throw");
    var e31 = E2.at(-1), t4 = e31.excPtr;
    throw e31.set_rethrown(true), e31.set_caught(false), D2++, Ei(t4), O2 = new _2(t4), O2;
  };
  function Ce2(e31, t4, n3) {
    throw e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, new _e2(e31).init(t4, n3), Ei(e31), O2 = new _2(e31), D2++, O2;
  }
  var we2 = () => D2;
  function Te2(e31) {
    throw e31 >>>= 0, O2 || (O2 = new _2(e31)), O2;
  }
  var j2 = {
    isAbs: (e31) => e31.charAt(0) === "/",
    splitPath: (e31) => /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e31).slice(1),
    normalizeArray: (e31, t4) => {
      for (var n3 = 0, r3 = e31.length - 1; r3 >= 0; r3--) {
        var i3 = e31[r3];
        i3 === "." ? e31.splice(r3, 1) : i3 === ".." ? (e31.splice(r3, 1), n3++) : n3 && (e31.splice(r3, 1), n3--);
      }
      if (t4) for (; n3; n3--) e31.unshift("..");
      return e31;
    },
    normalize: (e31) => {
      var t4 = j2.isAbs(e31), n3 = e31.slice(-1) === "/";
      return e31 = j2.normalizeArray(e31.split("/").filter((e32) => !!e32), !t4).join("/"), !e31 && !t4 && (e31 = "."), e31 && n3 && (e31 += "/"), (t4 ? "/" : "") + e31;
    },
    dirname: (e31) => {
      var t4 = j2.splitPath(e31), n3 = t4[0], r3 = t4[1];
      return !n3 && !r3 ? "." : (r3 && (r3 = r3.slice(0, -1)), n3 + r3);
    },
    basename: (e31) => e31 && e31.match(/([^\/]+|\/)\/*$/)[1],
    join: (...e31) => j2.normalize(e31.join("/")),
    join2: (e31, t4) => j2.normalize(e31 + "/" + t4)
  }, Ee2 = () => (e31) => (crypto.getRandomValues(e31), 0), De2 = (e31) => (De2 = Ee2())(e31), Oe2 = {
    resolve: (...e31) => {
      for (var t4 = "", n3 = false, r3 = e31.length - 1; r3 >= -1 && !n3; r3--) {
        var i3 = r3 >= 0 ? e31[r3] : R2.cwd();
        if (typeof i3 != "string") throw TypeError("Arguments to path.resolve must be strings");
        if (!i3) return "";
        t4 = i3 + "/" + t4, n3 = j2.isAbs(i3);
      }
      return t4 = j2.normalizeArray(t4.split("/").filter((e32) => !!e32), !n3).join("/"), (n3 ? "/" : "") + t4 || ".";
    },
    relative: (e31, t4) => {
      e31 = Oe2.resolve(e31).slice(1), t4 = Oe2.resolve(t4).slice(1);
      function n3(e32) {
        for (var t5 = 0; t5 < e32.length && e32[t5] === ""; t5++) ;
        for (var n4 = e32.length - 1; n4 >= 0 && e32[n4] === ""; n4--) ;
        return t5 > n4 ? [] : e32.slice(t5, n4 - t5 + 1);
      }
      for (var r3 = n3(e31.split("/")), i3 = n3(t4.split("/")), a3 = Math.min(r3.length, i3.length), o3 = a3, s3 = 0; s3 < a3; s3++) if (r3[s3] !== i3[s3]) {
        o3 = s3;
        break;
      }
      for (var c3 = [], s3 = o3; s3 < r3.length; s3++) c3.push("..");
      return c3 = c3.concat(i3.slice(o3)), c3.join("/");
    }
  }, M2 = globalThis.TextDecoder && new TextDecoder(), ke2 = (e31, t4, n3, r3) => {
    var i3 = t4 + n3;
    if (r3) return i3;
    for (; e31[t4] && !(t4 >= i3); ) ++t4;
    return t4;
  }, Ae2 = (e31, t4 = 0, n3, r3) => {
    t4 >>>= 0;
    var i3 = ke2(e31, t4, n3, r3);
    if (i3 - t4 > 16 && e31.buffer && M2) return M2.decode(e31.subarray(t4, i3));
    for (var a3 = ""; t4 < i3; ) {
      var o3 = e31[t4++];
      if (!(o3 & 128)) a3 += String.fromCharCode(o3);
      else {
        var s3 = e31[t4++] & 63;
        if ((o3 & 224) == 192) a3 += String.fromCharCode((o3 & 31) << 6 | s3);
        else {
          var c3 = e31[t4++] & 63;
          if (o3 = (o3 & 240) == 224 ? (o3 & 15) << 12 | s3 << 6 | c3 : (o3 & 7) << 18 | s3 << 12 | c3 << 6 | e31[t4++] & 63, o3 < 65536) a3 += String.fromCharCode(o3);
          else {
            var l3 = o3 - 65536;
            a3 += String.fromCharCode(55296 | l3 >> 10, 56320 | l3 & 1023);
          }
        }
      }
    }
    return a3;
  }, je2 = [], N2 = (e31) => {
    for (var t4 = 0, n3 = 0; n3 < e31.length; ++n3) {
      var r3 = e31.charCodeAt(n3);
      r3 <= 127 ? t4++ : r3 <= 2047 ? t4 += 2 : r3 >= 55296 && r3 <= 57343 ? (t4 += 4, ++n3) : t4 += 3;
    }
    return t4;
  }, Me2 = (e31, t4, n3, r3) => {
    if (n3 >>>= 0, !(r3 > 0)) return 0;
    for (var i3 = n3, a3 = n3 + r3 - 1, o3 = 0; o3 < e31.length; ++o3) {
      var s3 = e31.codePointAt(o3);
      if (s3 <= 127) {
        if (n3 >= a3) break;
        t4[n3++ >>> 0] = s3;
      } else if (s3 <= 2047) {
        if (n3 + 1 >= a3) break;
        t4[n3++ >>> 0] = 192 | s3 >> 6, t4[n3++ >>> 0] = 128 | s3 & 63;
      } else if (s3 <= 65535) {
        if (n3 + 2 >= a3) break;
        t4[n3++ >>> 0] = 224 | s3 >> 12, t4[n3++ >>> 0] = 128 | s3 >> 6 & 63, t4[n3++ >>> 0] = 128 | s3 & 63;
      } else {
        if (n3 + 3 >= a3) break;
        t4[n3++ >>> 0] = 240 | s3 >> 18, t4[n3++ >>> 0] = 128 | s3 >> 12 & 63, t4[n3++ >>> 0] = 128 | s3 >> 6 & 63, t4[n3++ >>> 0] = 128 | s3 & 63, o3++;
      }
    }
    return t4[n3 >>> 0] = 0, n3 - i3;
  }, Ne2 = (e31, t4, n3) => {
    var r3 = n3 > 0 ? n3 : N2(e31) + 1, i3 = Array(r3), a3 = Me2(e31, i3, 0, i3.length);
    return t4 && (i3.length = a3), i3;
  }, Pe2 = () => {
    if (!je2.length) {
      var e31 = null;
      if (globalThis.window?.prompt && (e31 = window.prompt("Input: "), e31 !== null && (e31 += "\n")), !e31) return null;
      je2 = Ne2(e31, true);
    }
    return je2.shift();
  }, P2 = {
    ttys: [],
    init() {
    },
    shutdown() {
    },
    register(e31, t4) {
      P2.ttys[e31] = {
        input: [],
        output: [],
        ops: t4
      }, R2.registerDevice(e31, P2.stream_ops);
    },
    stream_ops: {
      open(e31) {
        var t4 = P2.ttys[e31.node.rdev];
        if (!t4) throw new R2.ErrnoError(43);
        e31.tty = t4, e31.seekable = false;
      },
      close(e31) {
        e31.tty.ops.fsync(e31.tty);
      },
      fsync(e31) {
        e31.tty.ops.fsync(e31.tty);
      },
      read(e31, t4, n3, r3, i3) {
        if (!e31.tty || !e31.tty.ops.get_char) throw new R2.ErrnoError(60);
        for (var a3 = 0, o3 = 0; o3 < r3; o3++) {
          var s3;
          try {
            s3 = e31.tty.ops.get_char(e31.tty);
          } catch {
            throw new R2.ErrnoError(29);
          }
          if (s3 === void 0 && !a3) throw new R2.ErrnoError(6);
          if (s3 == null) break;
          a3++, t4[n3 + o3] = s3;
        }
        return a3 && (e31.node.atime = Date.now()), a3;
      },
      write(e31, t4, n3, r3, i3) {
        if (!e31.tty || !e31.tty.ops.put_char) throw new R2.ErrnoError(60);
        try {
          for (var a3 = 0; a3 < r3; a3++) e31.tty.ops.put_char(e31.tty, t4[n3 + a3]);
        } catch {
          throw new R2.ErrnoError(29);
        }
        return r3 && (e31.node.mtime = e31.node.ctime = Date.now()), a3;
      }
    },
    default_tty_ops: {
      get_char(e31) {
        return Pe2();
      },
      put_char(e31, t4) {
        t4 === null || t4 === 10 ? (d2(Ae2(e31.output)), e31.output = []) : t4 != 0 && e31.output.push(t4);
      },
      fsync(e31) {
        e31.output?.length > 0 && (d2(Ae2(e31.output)), e31.output = []);
      },
      ioctl_tcgets(e31) {
        return {
          c_iflag: 25856,
          c_oflag: 5,
          c_cflag: 191,
          c_lflag: 35387,
          c_cc: [
            3,
            28,
            127,
            21,
            4,
            0,
            1,
            0,
            17,
            19,
            26,
            0,
            18,
            15,
            23,
            22,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        };
      },
      ioctl_tcsets(e31, t4, n3) {
        return 0;
      },
      ioctl_tiocgwinsz(e31) {
        return [24, 80];
      }
    },
    default_tty1_ops: {
      put_char(e31, t4) {
        t4 === null || t4 === 10 ? (f2(Ae2(e31.output)), e31.output = []) : t4 != 0 && e31.output.push(t4);
      },
      fsync(e31) {
        e31.output?.length > 0 && (f2(Ae2(e31.output)), e31.output = []);
      }
    }
  }, F2, Fe2 = (e31, t4) => F2.fill(0, e31, e31 + t4), Ie2 = (e31, t4) => Math.ceil(e31 / t4) * t4, Le2 = (e31) => {
    e31 = Ie2(e31, 65536);
    var t4 = xi(65536, e31);
    return t4 && Fe2(t4, e31), t4;
  }, I2 = {
    ops_table: null,
    mount(e31) {
      return I2.createNode(null, "/", 16895, 0);
    },
    createNode(e31, t4, n3, r3) {
      if (R2.isBlkdev(n3) || R2.isFIFO(n3)) throw new R2.ErrnoError(63);
      I2.ops_table || (I2.ops_table = {
        dir: {
          node: {
            getattr: I2.node_ops.getattr,
            setattr: I2.node_ops.setattr,
            lookup: I2.node_ops.lookup,
            mknod: I2.node_ops.mknod,
            rename: I2.node_ops.rename,
            unlink: I2.node_ops.unlink,
            rmdir: I2.node_ops.rmdir,
            readdir: I2.node_ops.readdir,
            symlink: I2.node_ops.symlink
          },
          stream: { llseek: I2.stream_ops.llseek }
        },
        file: {
          node: {
            getattr: I2.node_ops.getattr,
            setattr: I2.node_ops.setattr
          },
          stream: {
            llseek: I2.stream_ops.llseek,
            read: I2.stream_ops.read,
            write: I2.stream_ops.write,
            mmap: I2.stream_ops.mmap,
            msync: I2.stream_ops.msync
          }
        },
        link: {
          node: {
            getattr: I2.node_ops.getattr,
            setattr: I2.node_ops.setattr,
            readlink: I2.node_ops.readlink
          },
          stream: {}
        },
        chrdev: {
          node: {
            getattr: I2.node_ops.getattr,
            setattr: I2.node_ops.setattr
          },
          stream: R2.chrdev_stream_ops
        }
      });
      var i3 = R2.createNode(e31, t4, n3, r3);
      return R2.isDir(i3.mode) ? (i3.node_ops = I2.ops_table.dir.node, i3.stream_ops = I2.ops_table.dir.stream, i3.contents = {}) : R2.isFile(i3.mode) ? (i3.node_ops = I2.ops_table.file.node, i3.stream_ops = I2.ops_table.file.stream, i3.usedBytes = 0, i3.contents = I2.emptyFileContents ?? (I2.emptyFileContents = /* @__PURE__ */ new Uint8Array())) : R2.isLink(i3.mode) ? (i3.node_ops = I2.ops_table.link.node, i3.stream_ops = I2.ops_table.link.stream) : R2.isChrdev(i3.mode) && (i3.node_ops = I2.ops_table.chrdev.node, i3.stream_ops = I2.ops_table.chrdev.stream), i3.atime = i3.mtime = i3.ctime = Date.now(), e31 && (e31.contents[t4] = i3, e31.atime = e31.mtime = e31.ctime = i3.atime), i3;
    },
    getFileDataAsTypedArray(e31) {
      return e31.contents.subarray(0, e31.usedBytes);
    },
    expandFileStorage(e31, t4) {
      var n3 = e31.contents.length;
      if (!(n3 >= t4)) {
        t4 = Math.max(t4, n3 * (n3 < 1048576 ? 2 : 1.125) >>> 0), n3 && (t4 = Math.max(t4, 256));
        var r3 = I2.getFileDataAsTypedArray(e31);
        e31.contents = new Uint8Array(t4), e31.contents.set(r3);
      }
    },
    resizeFileStorage(e31, t4) {
      if (e31.usedBytes != t4) {
        var n3 = e31.contents;
        e31.contents = new Uint8Array(t4), e31.contents.set(n3.subarray(0, Math.min(t4, e31.usedBytes))), e31.usedBytes = t4;
      }
    },
    node_ops: {
      getattr(e31) {
        var t4 = {};
        return t4.dev = R2.isChrdev(e31.mode) ? e31.id : 1, t4.ino = e31.id, t4.mode = e31.mode, t4.nlink = 1, t4.uid = 0, t4.gid = 0, t4.rdev = e31.rdev, t4.size = R2.isDir(e31.mode) ? 4096 : R2.isFile(e31.mode) ? e31.usedBytes : R2.isLink(e31.mode) ? e31.link.length : 0, t4.atime = new Date(e31.atime), t4.mtime = new Date(e31.mtime), t4.ctime = new Date(e31.ctime), t4.blksize = 4096, t4.blocks = Math.ceil(t4.size / t4.blksize), t4;
      },
      setattr(e31, t4) {
        for (let n3 of [
          "mode",
          "atime",
          "mtime",
          "ctime"
        ]) t4[n3] != null && (e31[n3] = t4[n3]);
        t4.size !== void 0 && I2.resizeFileStorage(e31, t4.size);
      },
      lookup(e31, t4) {
        throw I2.doesNotExistError || (I2.doesNotExistError = new R2.ErrnoError(44), I2.doesNotExistError.stack = "<generic error, no stack>"), I2.doesNotExistError;
      },
      mknod(e31, t4, n3, r3) {
        return I2.createNode(e31, t4, n3, r3);
      },
      rename(e31, t4, n3) {
        var r3;
        try {
          r3 = R2.lookupNode(t4, n3);
        } catch {
        }
        if (r3) {
          if (R2.isDir(e31.mode)) for (var i3 in r3.contents) throw new R2.ErrnoError(55);
          R2.hashRemoveNode(r3);
        }
        delete e31.parent.contents[e31.name], t4.contents[n3] = e31, e31.name = n3, t4.ctime = t4.mtime = e31.parent.ctime = e31.parent.mtime = Date.now();
      },
      unlink(e31, t4) {
        delete e31.contents[t4], e31.ctime = e31.mtime = Date.now();
      },
      rmdir(e31, t4) {
        for (var n3 in R2.lookupNode(e31, t4).contents) throw new R2.ErrnoError(55);
        delete e31.contents[t4], e31.ctime = e31.mtime = Date.now();
      },
      readdir(e31) {
        return [
          ".",
          "..",
          ...Object.keys(e31.contents)
        ];
      },
      symlink(e31, t4, n3) {
        var r3 = I2.createNode(e31, t4, 41471, 0);
        return r3.link = n3, r3;
      },
      readlink(e31) {
        if (!R2.isLink(e31.mode)) throw new R2.ErrnoError(28);
        return e31.link;
      }
    },
    stream_ops: {
      read(e31, t4, n3, r3, i3) {
        var a3 = e31.node.contents;
        if (i3 >= e31.node.usedBytes) return 0;
        var o3 = Math.min(e31.node.usedBytes - i3, r3);
        return t4.set(a3.subarray(i3, i3 + o3), n3), o3;
      },
      write(e31, t4, n3, r3, i3, a3) {
        if (t4.buffer === b2.buffer && (a3 = false), !r3) return 0;
        var o3 = e31.node;
        return o3.mtime = o3.ctime = Date.now(), a3 ? (o3.contents = t4.subarray(n3, n3 + r3), o3.usedBytes = r3) : !o3.usedBytes && !i3 ? (o3.contents = t4.slice(n3, n3 + r3), o3.usedBytes = r3) : (I2.expandFileStorage(o3, i3 + r3), o3.contents.set(t4.subarray(n3, n3 + r3), i3), o3.usedBytes = Math.max(o3.usedBytes, i3 + r3)), r3;
      },
      llseek(e31, t4, n3) {
        var r3 = t4;
        if (n3 === 1 ? r3 += e31.position : n3 === 2 && R2.isFile(e31.node.mode) && (r3 += e31.node.usedBytes), r3 < 0) throw new R2.ErrnoError(28);
        return r3;
      },
      mmap(e31, t4, n3, r3, i3) {
        if (!R2.isFile(e31.node.mode)) throw new R2.ErrnoError(43);
        var a3, o3, s3 = e31.node.contents;
        if (!(i3 & 2) && s3.buffer === b2.buffer) o3 = false, a3 = s3.byteOffset;
        else {
          if (o3 = true, a3 = Le2(t4), !a3) throw new R2.ErrnoError(48);
          s3 && ((n3 > 0 || n3 + t4 < s3.length) && (s3 = s3.subarray ? s3.subarray(n3, n3 + t4) : Array.prototype.slice.call(s3, n3, n3 + t4)), b2.set(s3, a3 >>> 0));
        }
        return {
          ptr: a3,
          allocated: o3
        };
      },
      msync(e31, t4, n3, r3, i3) {
        return I2.stream_ops.write(e31, t4, 0, r3, n3, false), 0;
      }
    }
  }, Re2 = (e31) => {
    if (typeof e31 != "string") return e31;
    var t4 = {
      r: 0,
      "r+": 2,
      w: 577,
      "w+": 578,
      a: 1089,
      "a+": 1090
    }[e31];
    if (t4 === void 0) throw Error(`Unknown file open mode: ${e31}`);
    return t4;
  }, ze2 = (e31) => (typeof e31 == "string" && (e31 = Ne2(e31, true)), e31.subarray || (e31 = new Uint8Array(e31)), e31), Be2 = (e31, t4) => {
    var n3 = 0;
    return e31 && (n3 |= 365), t4 && (n3 |= 146), n3;
  }, L2 = async (e31) => {
    var t4 = await l2(e31);
    return new Uint8Array(t4);
  }, Ve2 = (...e31) => R2.createDataFile(...e31), He2 = (e31) => e31, Ue2 = null, We2 = async () => Ue2, Ge2 = 0, Ke2 = null, qe2 = (e31) => {
    Ge2--, Ge2 || Ke2();
  }, Je2 = (e31) => {
    Ge2 || (Ue2 = new Promise((e32) => Ke2 = e32)), Ge2++;
  }, Ye2 = [], Xe2 = async (e31, t4) => {
    typeof Browser < "u" && Browser.init();
    for (var n3 of Ye2) if (n3.canHandle(t4)) return n3.handle(e31, t4);
    return e31;
  }, Ze2 = async (e31, t4, n3, r3, i3, a3, o3, s3) => {
    var c3 = t4 ? Oe2.resolve(j2.join2(e31, t4)) : e31, l3 = He2(`cp ${c3}`);
    Je2(l3);
    try {
      var u3 = n3;
      typeof n3 == "string" && (u3 = await L2(n3)), u3 = await Xe2(u3, c3), s3?.(), a3 || Ve2(e31, t4, u3, r3, i3, o3);
    } finally {
      qe2(l3);
    }
  }, Qe2 = (e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) => {
    Ze2(e31, t4, n3, r3, i3, s3, c3, l3).then(a3).catch(o3);
  }, R2 = {
    root: null,
    mounts: [],
    devices: {},
    streams: [],
    nextInode: 1,
    nameTable: null,
    currentPath: "/",
    initialized: false,
    ignorePermissions: true,
    filesystems: null,
    syncFSRequests: 0,
    ErrnoError: class {
      constructor(e31) {
        __publicField(this, "name", "ErrnoError");
        this.errno = e31;
      }
    },
    FSStream: class {
      constructor() {
        __publicField(this, "shared", {});
      }
      get object() {
        return this.node;
      }
      set object(e31) {
        this.node = e31;
      }
      get isRead() {
        return (this.flags & 2097155) != 1;
      }
      get isWrite() {
        return !!(this.flags & 2097155);
      }
      get isAppend() {
        return this.flags & 1024;
      }
      get flags() {
        return this.shared.flags;
      }
      set flags(e31) {
        this.shared.flags = e31;
      }
      get position() {
        return this.shared.position;
      }
      set position(e31) {
        this.shared.position = e31;
      }
    },
    FSNode: class {
      constructor(e31, t4, n3, r3) {
        __publicField(this, "node_ops", {});
        __publicField(this, "stream_ops", {});
        __publicField(this, "readMode", 365);
        __publicField(this, "writeMode", 146);
        __publicField(this, "mounted", null);
        e31 || (e31 = this), this.parent = e31, this.mount = e31.mount, this.id = R2.nextInode++, this.name = t4, this.mode = n3, this.rdev = r3, this.atime = this.mtime = this.ctime = Date.now();
      }
      get read() {
        return (this.mode & this.readMode) === this.readMode;
      }
      set read(e31) {
        e31 ? this.mode |= this.readMode : this.mode &= ~this.readMode;
      }
      get write() {
        return (this.mode & this.writeMode) === this.writeMode;
      }
      set write(e31) {
        e31 ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
      }
      get isFolder() {
        return R2.isDir(this.mode);
      }
      get isDevice() {
        return R2.isChrdev(this.mode);
      }
      addListener(e31, t4 = false) {
        var n3 = {
          cb: e31,
          exclusive: t4
        }, r3 = this.listeners ?? (this.listeners = /* @__PURE__ */ new Set());
        return r3.add(n3), {
          listeners: r3,
          entry: n3
        };
      }
      notifyListeners(e31) {
        if (this.listeners) {
          var t4;
          for (var n3 of this.listeners) n3.exclusive ? (t4 || (t4 = [])).push(n3) : n3.cb(e31);
          if (t4) {
            var r3 = (this.exclTurn || 0) % t4.length;
            this.exclTurn = r3 + 1, t4[r3].cb(e31);
          }
        }
      }
    },
    lookupPath(e31, t4 = {}) {
      if (!e31) throw new R2.ErrnoError(44);
      t4.follow_mount ?? (t4.follow_mount = true), j2.isAbs(e31) || (e31 = R2.cwd() + "/" + e31);
      linkloop: for (var n3 = 0; n3 < 40; n3++) {
        for (var r3 = e31.split("/").filter((e32) => !!e32), i3 = R2.root, a3 = "/", o3 = 0; o3 < r3.length; o3++) {
          var s3 = o3 === r3.length - 1;
          if (s3 && t4.parent) break;
          if (r3[o3] !== ".") {
            if (r3[o3] === "..") {
              if (a3 = j2.dirname(a3), R2.isRoot(i3)) {
                e31 = a3 + "/" + r3.slice(o3 + 1).join("/"), n3--;
                continue linkloop;
              }
              i3 = i3.parent;
            } else {
              a3 = j2.join2(a3, r3[o3]);
              try {
                i3 = R2.lookupNode(i3, r3[o3]);
              } catch (e32) {
                if (e32?.errno === 44 && s3 && t4.noent_okay) return { path: a3 };
                throw e32;
              }
              if (R2.isMountpoint(i3) && (!s3 || t4.follow_mount) && (i3 = i3.mounted.root), R2.isLink(i3.mode) && (!s3 || t4.follow)) {
                if (!i3.node_ops.readlink) throw new R2.ErrnoError(52);
                var c3 = i3.node_ops.readlink(i3);
                j2.isAbs(c3) || (c3 = j2.dirname(a3) + "/" + c3), e31 = c3 + "/" + r3.slice(o3 + 1).join("/");
                continue linkloop;
              }
            }
          }
        }
        return {
          path: a3,
          node: i3
        };
      }
      throw new R2.ErrnoError(32);
    },
    getPath(e31) {
      for (var t4; ; ) {
        if (R2.isRoot(e31)) {
          var n3 = e31.mount.mountpoint;
          return t4 ? n3[n3.length - 1] === "/" ? n3 + t4 : `${n3}/${t4}` : n3;
        }
        t4 = t4 ? `${e31.name}/${t4}` : e31.name, e31 = e31.parent;
      }
    },
    hashName(e31, t4) {
      for (var n3 = 0, r3 = 0; r3 < t4.length; r3++) n3 = (n3 << 5) - n3 + t4.charCodeAt(r3) | 0;
      return (e31 + n3 >>> 0) % R2.nameTable.length;
    },
    hashAddNode(e31) {
      var t4 = R2.hashName(e31.parent.id, e31.name);
      e31.name_next = R2.nameTable[t4], R2.nameTable[t4] = e31;
    },
    hashRemoveNode(e31) {
      var t4 = R2.hashName(e31.parent.id, e31.name);
      if (R2.nameTable[t4] === e31) R2.nameTable[t4] = e31.name_next;
      else for (var n3 = R2.nameTable[t4]; n3; ) {
        if (n3.name_next === e31) {
          n3.name_next = e31.name_next;
          break;
        }
        n3 = n3.name_next;
      }
    },
    lookupNode(e31, t4) {
      var n3 = R2.mayLookup(e31);
      if (n3) throw new R2.ErrnoError(n3);
      for (var r3 = R2.hashName(e31.id, t4), i3 = R2.nameTable[r3]; i3; i3 = i3.name_next) {
        var a3 = i3.name;
        if (i3.parent.id === e31.id && a3 === t4) return i3;
      }
      return R2.lookup(e31, t4);
    },
    createNode(e31, t4, n3, r3) {
      var i3 = new R2.FSNode(e31, t4, n3, r3);
      return R2.hashAddNode(i3), i3;
    },
    destroyNode(e31) {
      R2.hashRemoveNode(e31);
    },
    isRoot(e31) {
      return e31 === e31.parent;
    },
    isMountpoint(e31) {
      return !!e31.mounted;
    },
    isFile(e31) {
      return (e31 & 61440) == 32768;
    },
    isDir(e31) {
      return (e31 & 61440) == 16384;
    },
    isLink(e31) {
      return (e31 & 61440) == 40960;
    },
    isChrdev(e31) {
      return (e31 & 61440) == 8192;
    },
    isBlkdev(e31) {
      return (e31 & 61440) == 24576;
    },
    isFIFO(e31) {
      return (e31 & 61440) == 4096;
    },
    isSocket(e31) {
      return (e31 & 49152) == 49152;
    },
    flagsToPermissionString(e31) {
      var t4 = [
        "r",
        "w",
        "rw"
      ][e31 & 3];
      return e31 & 512 && (t4 += "w"), t4;
    },
    nodePermissions(e31, t4) {
      return R2.ignorePermissions ? 0 : t4.includes("r") && !(e31.mode & 292) || t4.includes("w") && !(e31.mode & 146) || t4.includes("x") && !(e31.mode & 73) ? 2 : 0;
    },
    mayLookup(e31) {
      return R2.isDir(e31.mode) ? R2.nodePermissions(e31, "x") || (e31.node_ops.lookup ? 0 : 2) : 54;
    },
    mayCreate(e31, t4) {
      if (!R2.isDir(e31.mode)) return 54;
      try {
        return R2.lookupNode(e31, t4), 20;
      } catch {
      }
      return R2.nodePermissions(e31, "wx");
    },
    mayDelete(e31, t4, n3) {
      var r3;
      try {
        r3 = R2.lookupNode(e31, t4);
      } catch (e32) {
        return e32.errno;
      }
      var i3 = R2.nodePermissions(e31, "wx");
      if (i3) return i3;
      if (n3) {
        if (!R2.isDir(r3.mode)) return 54;
        if (R2.isRoot(r3) || R2.getPath(r3) === R2.cwd()) return 10;
      } else if (R2.isDir(r3.mode)) return 31;
      return 0;
    },
    mayOpen(e31, t4) {
      if (!e31) return 44;
      if (R2.isLink(e31.mode)) return 32;
      var n3 = R2.flagsToPermissionString(t4);
      return R2.isDir(e31.mode) && (n3 !== "r" || t4 & 576) ? 31 : R2.nodePermissions(e31, n3);
    },
    checkOpExists(e31, t4) {
      if (!e31) throw new R2.ErrnoError(t4);
      return e31;
    },
    MAX_OPEN_FDS: 4096,
    nextfd() {
      for (var e31 = 0; e31 <= R2.MAX_OPEN_FDS; e31++) if (!R2.streams[e31]) return e31;
      throw new R2.ErrnoError(33);
    },
    getStreamChecked(e31) {
      var t4 = R2.getStream(e31);
      if (!t4) throw new R2.ErrnoError(8);
      return t4;
    },
    getStream: (e31) => R2.streams[e31],
    createStream(e31, t4 = -1) {
      return e31 = Object.assign(new R2.FSStream(), e31), t4 == -1 && (t4 = R2.nextfd()), e31.fd = t4, R2.streams[t4] = e31, e31;
    },
    closeStream(e31) {
      R2.streams[e31] = null;
    },
    dupStream(e31, t4 = -1) {
      var n3 = R2.createStream(e31, t4);
      return n3.stream_ops?.dup?.(n3), n3;
    },
    doSetAttr(e31, t4, n3) {
      var r3 = e31?.stream_ops.setattr, i3 = r3 ? e31 : t4;
      r3 ?? (r3 = t4.node_ops.setattr), R2.checkOpExists(r3, 63);
      try {
        r3(i3, n3);
      } catch (e32) {
        throw e32 instanceof RangeError ? new R2.ErrnoError(22) : e32;
      }
    },
    chrdev_stream_ops: {
      open(e31) {
        e31.stream_ops = R2.getDevice(e31.node.rdev).stream_ops, e31.stream_ops.open?.(e31);
      },
      llseek() {
        throw new R2.ErrnoError(70);
      }
    },
    major: (e31) => e31 >> 8,
    minor: (e31) => e31 & 255,
    makedev: (e31, t4) => e31 << 8 | t4,
    registerDevice(e31, t4) {
      R2.devices[e31] = { stream_ops: t4 };
    },
    getDevice: (e31) => R2.devices[e31],
    getMounts(e31) {
      for (var t4 = [], n3 = [e31]; n3.length; ) {
        var r3 = n3.pop();
        t4.push(r3), n3.push(...r3.mounts);
      }
      return t4;
    },
    syncfs(e31, t4) {
      typeof e31 == "function" && (t4 = e31, e31 = false), R2.syncFSRequests++, R2.syncFSRequests > 1 && f2(`warning: ${R2.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
      var n3 = R2.getMounts(R2.root.mount), r3 = 0;
      function i3(e32) {
        return R2.syncFSRequests--, t4(e32);
      }
      function a3(e32) {
        if (e32) return a3.errored ? void 0 : (a3.errored = true, i3(e32));
        ++r3 >= n3.length && i3(null);
      }
      for (var o3 of n3) o3.type.syncfs ? o3.type.syncfs(o3, e31, a3) : a3(null);
    },
    mount(e31, t4, n3) {
      var r3 = n3 === "/", i3 = !n3, a3;
      if (r3 && R2.root) throw new R2.ErrnoError(10);
      if (!r3 && !i3) {
        var o3 = R2.lookupPath(n3, { follow_mount: false });
        if (n3 = o3.path, a3 = o3.node, R2.isMountpoint(a3)) throw new R2.ErrnoError(10);
        if (!R2.isDir(a3.mode)) throw new R2.ErrnoError(54);
      }
      var s3 = {
        type: e31,
        opts: t4,
        mountpoint: n3,
        mounts: []
      }, c3 = e31.mount(s3);
      return c3.mount = s3, s3.root = c3, r3 ? R2.root = c3 : a3 && (a3.mounted = s3, a3.mount && a3.mount.mounts.push(s3)), c3;
    },
    unmount(e31) {
      var t4 = R2.lookupPath(e31, { follow_mount: false });
      if (!R2.isMountpoint(t4.node)) throw new R2.ErrnoError(28);
      var n3 = t4.node, r3 = n3.mounted, i3 = R2.getMounts(r3);
      for (var [a3, o3] of Object.entries(R2.nameTable)) for (; o3; ) {
        var s3 = o3.name_next;
        i3.includes(o3.mount) && R2.destroyNode(o3), o3 = s3;
      }
      n3.mounted = null;
      var c3 = n3.mount.mounts.indexOf(r3);
      n3.mount.mounts.splice(c3, 1);
    },
    lookup(e31, t4) {
      return e31.node_ops.lookup(e31, t4);
    },
    mknod(e31, t4, n3) {
      var r3 = R2.lookupPath(e31, { parent: true }).node, i3 = j2.basename(e31);
      if (!i3) throw new R2.ErrnoError(28);
      if (i3 === "." || i3 === "..") throw new R2.ErrnoError(20);
      var a3 = R2.mayCreate(r3, i3);
      if (a3) throw new R2.ErrnoError(a3);
      if (!r3.node_ops.mknod) throw new R2.ErrnoError(63);
      return r3.node_ops.mknod(r3, i3, t4, n3);
    },
    statfs(e31) {
      return R2.statfsNode(R2.lookupPath(e31, { follow: true }).node);
    },
    statfsStream(e31) {
      return R2.statfsNode(e31.node);
    },
    statfsNode(e31) {
      var t4 = {
        bsize: 4096,
        frsize: 4096,
        blocks: 1e6,
        bfree: 5e5,
        bavail: 5e5,
        files: R2.nextInode,
        ffree: R2.nextInode - 1,
        fsid: 42,
        flags: 2,
        namelen: 255
      };
      return e31.node_ops.statfs && Object.assign(t4, e31.node_ops.statfs(e31.mount.opts.root)), t4;
    },
    create(e31, t4 = 438) {
      return t4 &= 4095, t4 |= 32768, R2.mknod(e31, t4, 0);
    },
    mkdir(e31, t4 = 511) {
      return t4 &= 1023, t4 |= 16384, R2.mknod(e31, t4, 0);
    },
    mkdirTree(e31, t4) {
      var n3 = e31.split("/"), r3 = "";
      for (var i3 of n3) if (i3) {
        (r3 || j2.isAbs(e31)) && (r3 += "/"), r3 += i3;
        try {
          R2.mkdir(r3, t4);
        } catch (e32) {
          if (e32.errno != 20) throw e32;
        }
      }
    },
    mkdev(e31, t4, n3) {
      return n3 === void 0 && (n3 = t4, t4 = 438), t4 |= 8192, R2.mknod(e31, t4, n3);
    },
    symlink(e31, t4) {
      if (!Oe2.resolve(e31)) throw new R2.ErrnoError(44);
      var n3 = R2.lookupPath(t4, { parent: true }).node;
      if (!n3) throw new R2.ErrnoError(44);
      var r3 = j2.basename(t4), i3 = R2.mayCreate(n3, r3);
      if (i3) throw new R2.ErrnoError(i3);
      if (!n3.node_ops.symlink) throw new R2.ErrnoError(63);
      return n3.node_ops.symlink(n3, r3, e31);
    },
    link(e31, t4, n3) {
      var r3 = R2.lookupPath(t4, { parent: true }).node;
      if (!r3) throw new R2.ErrnoError(44);
      var i3 = j2.basename(t4), a3 = R2.mayCreate(r3, i3);
      if (a3) throw new R2.ErrnoError(a3);
      if (!r3.node_ops.link) throw new R2.ErrnoError(34);
      return r3.node_ops.link(r3, i3, e31, n3);
    },
    rename(e31, t4) {
      var n3 = j2.dirname(e31), r3 = j2.dirname(t4), i3 = j2.basename(e31), a3 = j2.basename(t4), o3 = R2.lookupPath(e31, { parent: true }), s3 = o3.node, c3;
      if (o3 = R2.lookupPath(t4, { parent: true }), c3 = o3.node, !s3 || !c3) throw new R2.ErrnoError(44);
      if (s3.mount !== c3.mount) throw new R2.ErrnoError(75);
      var l3 = R2.lookupNode(s3, i3), u3 = Oe2.relative(e31, r3);
      if (u3.charAt(0) !== ".") throw new R2.ErrnoError(28);
      if (u3 = Oe2.relative(t4, n3), u3.charAt(0) !== ".") throw new R2.ErrnoError(55);
      var d3;
      try {
        d3 = R2.lookupNode(c3, a3);
      } catch {
      }
      if (l3 !== d3) {
        var f3 = R2.isDir(l3.mode), p3 = R2.mayDelete(s3, i3, f3);
        if (p3 || (p3 = d3 ? R2.mayDelete(c3, a3, f3) : R2.mayCreate(c3, a3), p3)) throw new R2.ErrnoError(p3);
        if (!s3.node_ops.rename) throw new R2.ErrnoError(63);
        if (R2.isMountpoint(l3) || d3 && R2.isMountpoint(d3)) throw new R2.ErrnoError(10);
        if (c3 !== s3 && (p3 = R2.nodePermissions(s3, "w"), p3)) throw new R2.ErrnoError(p3);
        R2.hashRemoveNode(l3);
        try {
          s3.node_ops.rename(l3, c3, a3), l3.parent = c3;
        } catch (e32) {
          throw e32;
        } finally {
          R2.hashAddNode(l3);
        }
      }
    },
    rmdir(e31) {
      var t4 = R2.lookupPath(e31, { parent: true }).node, n3 = j2.basename(e31), r3 = R2.lookupNode(t4, n3), i3 = R2.mayDelete(t4, n3, true);
      if (i3) throw new R2.ErrnoError(i3);
      if (!t4.node_ops.rmdir) throw new R2.ErrnoError(63);
      if (R2.isMountpoint(r3)) throw new R2.ErrnoError(10);
      t4.node_ops.rmdir(t4, n3), R2.destroyNode(r3);
    },
    readdir(e31) {
      var t4 = R2.lookupPath(e31, { follow: true }).node;
      return R2.checkOpExists(t4.node_ops.readdir, 54)(t4);
    },
    unlink(e31) {
      var t4 = R2.lookupPath(e31, { parent: true }).node;
      if (!t4) throw new R2.ErrnoError(44);
      var n3 = j2.basename(e31), r3 = R2.lookupNode(t4, n3), i3 = R2.mayDelete(t4, n3, false);
      if (i3) throw new R2.ErrnoError(i3);
      if (!t4.node_ops.unlink) throw new R2.ErrnoError(63);
      if (R2.isMountpoint(r3)) throw new R2.ErrnoError(10);
      t4.node_ops.unlink(t4, n3), R2.destroyNode(r3);
    },
    readlink(e31) {
      var t4 = R2.lookupPath(e31).node;
      if (!t4) throw new R2.ErrnoError(44);
      if (!t4.node_ops.readlink) throw new R2.ErrnoError(28);
      return t4.node_ops.readlink(t4);
    },
    stat(e31, t4) {
      var n3 = R2.lookupPath(e31, { follow: !t4 }).node;
      return R2.checkOpExists(n3.node_ops.getattr, 63)(n3);
    },
    fstat(e31) {
      var t4 = R2.getStreamChecked(e31), n3 = t4.node, r3 = t4.stream_ops.getattr, i3 = r3 ? t4 : n3;
      return r3 ?? (r3 = n3.node_ops.getattr), R2.checkOpExists(r3, 63), r3(i3);
    },
    lstat(e31) {
      return R2.stat(e31, true);
    },
    doChmod(e31, t4, n3, r3) {
      R2.doSetAttr(e31, t4, {
        mode: n3 & 4095 | t4.mode & -4096,
        ctime: Date.now(),
        dontFollow: r3
      });
    },
    chmod(e31, t4, n3) {
      var r3 = typeof e31 == "string" ? R2.lookupPath(e31, { follow: !n3 }).node : e31;
      R2.doChmod(null, r3, t4, n3);
    },
    lchmod(e31, t4) {
      R2.chmod(e31, t4, true);
    },
    fchmod(e31, t4) {
      var n3 = R2.getStreamChecked(e31);
      R2.doChmod(n3, n3.node, t4, false);
    },
    doChown(e31, t4, n3) {
      R2.doSetAttr(e31, t4, {
        timestamp: Date.now(),
        dontFollow: n3
      });
    },
    chown(e31, t4, n3, r3) {
      var i3 = typeof e31 == "string" ? R2.lookupPath(e31, { follow: !r3 }).node : e31;
      R2.doChown(null, i3, r3);
    },
    lchown(e31, t4, n3) {
      R2.chown(e31, t4, n3, true);
    },
    fchown(e31, t4, n3) {
      var r3 = R2.getStreamChecked(e31);
      R2.doChown(r3, r3.node, false);
    },
    doTruncate(e31, t4, n3) {
      if (R2.isDir(t4.mode)) throw new R2.ErrnoError(31);
      if (!R2.isFile(t4.mode)) throw new R2.ErrnoError(28);
      var r3 = R2.nodePermissions(t4, "w");
      if (r3) throw new R2.ErrnoError(r3);
      R2.doSetAttr(e31, t4, {
        size: n3,
        timestamp: Date.now()
      });
    },
    truncate(e31, t4) {
      if (t4 < 0) throw new R2.ErrnoError(28);
      var n3 = typeof e31 == "string" ? R2.lookupPath(e31, { follow: true }).node : e31;
      R2.doTruncate(null, n3, t4);
    },
    ftruncate(e31, t4) {
      var n3 = R2.getStreamChecked(e31);
      if (t4 < 0 || !(n3.flags & 2097155)) throw new R2.ErrnoError(28);
      R2.doTruncate(n3, n3.node, t4);
    },
    utime(e31, t4, n3, r3) {
      var i3 = R2.lookupPath(e31, { follow: !r3 });
      R2.doSetAttr(null, i3.node, {
        atime: t4,
        mtime: n3,
        dontFollow: r3
      });
    },
    open(e31, t4, n3 = 438) {
      if (e31 === "") throw new R2.ErrnoError(44);
      t4 = Re2(t4), n3 = t4 & 64 ? n3 & 4095 | 32768 : 0;
      var r3, i3;
      if (typeof e31 == "object") r3 = e31;
      else {
        i3 = e31.endsWith("/");
        var a3 = R2.lookupPath(e31, {
          follow: !(t4 & 131072),
          noent_okay: true
        });
        r3 = a3.node, e31 = a3.path;
      }
      var o3 = false;
      if (t4 & 64) {
        if (r3) {
          if (t4 & 128) throw new R2.ErrnoError(20);
        } else if (i3) throw new R2.ErrnoError(31);
        else r3 = R2.mknod(e31, n3 | 511, 0), o3 = true;
      }
      if (!r3) throw new R2.ErrnoError(44);
      if (R2.isChrdev(r3.mode) && (t4 &= -513), t4 & 65536 && !R2.isDir(r3.mode)) throw new R2.ErrnoError(54);
      if (!o3) {
        var s3 = R2.mayOpen(r3, t4);
        if (s3) throw new R2.ErrnoError(s3);
      }
      t4 & 512 && !o3 && R2.truncate(r3, 0), t4 &= -131713;
      var c3 = R2.createStream({
        node: r3,
        path: R2.getPath(r3),
        flags: t4,
        seekable: true,
        position: 0,
        stream_ops: r3.stream_ops,
        ungotten: [],
        error: false
      });
      return c3.stream_ops.open && c3.stream_ops.open(c3), o3 && R2.chmod(r3, n3 & 511), c3;
    },
    close(e31) {
      if (R2.isClosed(e31)) throw new R2.ErrnoError(8);
      e31.getdents && (e31.getdents = null), e31.node?.notifyListeners(32);
      try {
        e31.stream_ops.close && e31.stream_ops.close(e31);
      } catch (e32) {
        throw e32;
      } finally {
        R2.closeStream(e31.fd);
      }
      e31.fd = null;
    },
    isClosed(e31) {
      return e31.fd === null;
    },
    llseek(e31, t4, n3) {
      if (R2.isClosed(e31)) throw new R2.ErrnoError(8);
      if (!e31.seekable || !e31.stream_ops.llseek) throw new R2.ErrnoError(70);
      if (n3 != 0 && n3 != 1 && n3 != 2) throw new R2.ErrnoError(28);
      return e31.position = e31.stream_ops.llseek(e31, t4, n3), e31.ungotten = [], e31.position;
    },
    read(e31, t4, n3, r3, i3) {
      if (r3 < 0 || i3 < 0) throw new R2.ErrnoError(28);
      if (R2.isClosed(e31) || (e31.flags & 2097155) == 1) throw new R2.ErrnoError(8);
      if (R2.isDir(e31.node.mode)) throw new R2.ErrnoError(31);
      if (!e31.stream_ops.read) throw new R2.ErrnoError(28);
      var a3 = i3 !== void 0;
      if (!a3) i3 = e31.position;
      else if (!e31.seekable) throw new R2.ErrnoError(70);
      var o3 = e31.stream_ops.read(e31, t4, n3, r3, i3);
      return a3 || (e31.position += o3), o3;
    },
    write(e31, t4, n3, r3, i3, a3) {
      if (r3 < 0 || i3 < 0) throw new R2.ErrnoError(28);
      if (R2.isClosed(e31) || !(e31.flags & 2097155)) throw new R2.ErrnoError(8);
      if (R2.isDir(e31.node.mode)) throw new R2.ErrnoError(31);
      if (!e31.stream_ops.write) throw new R2.ErrnoError(28);
      e31.seekable && e31.flags & 1024 && R2.llseek(e31, 0, 2);
      var o3 = i3 !== void 0;
      if (!o3) i3 = e31.position;
      else if (!e31.seekable) throw new R2.ErrnoError(70);
      var s3 = e31.stream_ops.write(e31, t4, n3, r3, i3, a3);
      return o3 || (e31.position += s3), s3;
    },
    mmap(e31, t4, n3, r3, i3) {
      if (r3 & 2 && !(i3 & 2) && (e31.flags & 2097155) != 2 || (e31.flags & 2097155) == 1) throw new R2.ErrnoError(2);
      if (!e31.stream_ops.mmap) throw new R2.ErrnoError(43);
      if (!t4) throw new R2.ErrnoError(28);
      return e31.stream_ops.mmap(e31, t4, n3, r3, i3);
    },
    msync(e31, t4, n3, r3, i3) {
      return e31.stream_ops.msync ? e31.stream_ops.msync(e31, t4, n3, r3, i3) : 0;
    },
    ioctl(e31, t4, n3) {
      if (!e31.stream_ops.ioctl) throw new R2.ErrnoError(59);
      return e31.stream_ops.ioctl(e31, t4, n3);
    },
    readFile(e31, t4 = {}) {
      t4.flags = t4.flags ?? 0, t4.encoding = t4.encoding ?? "binary", t4.encoding !== "utf8" && t4.encoding !== "binary" && v2(`Invalid encoding type "${t4.encoding}"`);
      var n3 = R2.open(e31, t4.flags), r3 = R2.stat(e31).size, i3 = new Uint8Array(r3);
      return R2.read(n3, i3, 0, r3, 0), t4.encoding === "utf8" && (i3 = Ae2(i3)), R2.close(n3), i3;
    },
    writeFile(e31, t4, n3 = {}) {
      n3.flags = n3.flags ?? 577;
      var r3 = R2.open(e31, n3.flags, n3.mode);
      t4 = ze2(t4), R2.write(r3, t4, 0, t4.byteLength, void 0, n3.canOwn), R2.close(r3);
    },
    cwd: () => R2.currentPath,
    chdir(e31) {
      var t4 = R2.lookupPath(e31, { follow: true });
      if (t4.node === null) throw new R2.ErrnoError(44);
      if (!R2.isDir(t4.node.mode)) throw new R2.ErrnoError(54);
      var n3 = R2.nodePermissions(t4.node, "x");
      if (n3) throw new R2.ErrnoError(n3);
      R2.currentPath = t4.path;
    },
    createDefaultDirectories() {
      R2.mkdir("/tmp"), R2.mkdir("/home"), R2.mkdir("/home/web_user");
    },
    createDefaultDevices() {
      R2.mkdir("/dev"), R2.registerDevice(R2.makedev(1, 3), {
        read: () => 0,
        write: (e32, t5, n4, r3, i3) => r3,
        llseek: () => 0
      }), R2.mkdev("/dev/null", R2.makedev(1, 3)), P2.register(R2.makedev(5, 0), P2.default_tty_ops), P2.register(R2.makedev(6, 0), P2.default_tty1_ops), R2.mkdev("/dev/tty", R2.makedev(5, 0)), R2.mkdev("/dev/tty1", R2.makedev(6, 0));
      var e31 = /* @__PURE__ */ new Uint8Array(1024), t4 = 0, n3 = () => (t4 || (t4 = (De2(e31), e31.byteLength)), e31[--t4]);
      R2.createDevice("/dev", "random", n3), R2.createDevice("/dev", "urandom", n3), R2.mkdir("/dev/shm"), R2.mkdir("/dev/shm/tmp");
    },
    createSpecialDirectories() {
      R2.mkdir("/proc");
      var e31 = R2.mkdir("/proc/self");
      R2.mkdir("/proc/self/fd"), R2.mount({ mount() {
        var t4 = R2.createNode(e31, "fd", 16895, 73);
        return t4.stream_ops = { llseek: I2.stream_ops.llseek }, t4.node_ops = {
          lookup(e32, t5) {
            var n3 = +t5, r3 = R2.getStreamChecked(n3), i3 = {
              parent: null,
              mount: { mountpoint: "fake" },
              node_ops: { readlink: () => r3.path },
              id: n3 + 1
            };
            return i3.parent = i3, i3;
          },
          readdir() {
            return Array.from(R2.streams.entries()).filter(([e32, t5]) => t5).map(([e32, t5]) => e32.toString());
          }
        }, t4;
      } }, {}, "/proc/self/fd");
    },
    createStandardStreams(e31, t4, n3) {
      e31 ? R2.createDevice("/dev", "stdin", e31) : R2.symlink("/dev/tty", "/dev/stdin"), t4 ? R2.createDevice("/dev", "stdout", null, t4) : R2.symlink("/dev/tty", "/dev/stdout"), n3 ? R2.createDevice("/dev", "stderr", null, n3) : R2.symlink("/dev/tty1", "/dev/stderr"), R2.open("/dev/stdin", 0), R2.open("/dev/stdout", 1), R2.open("/dev/stderr", 1);
    },
    staticInit() {
      R2.nameTable = Array(4096), R2.mount(I2, {}, "/"), R2.createDefaultDirectories(), R2.createDefaultDevices(), R2.createSpecialDirectories(), R2.filesystems = { MEMFS: I2 };
    },
    init(e31, t4, n3) {
      R2.initialized = true, R2.createStandardStreams(e31, t4, n3);
    },
    quit() {
      R2.initialized = false;
      for (var e31 of R2.streams) e31 && R2.close(e31);
    },
    findObject(e31, t4) {
      var n3 = R2.analyzePath(e31, t4);
      return n3.exists ? n3.object : null;
    },
    analyzePath(e31, t4) {
      try {
        var n3 = R2.lookupPath(e31, { follow: !t4 });
        e31 = n3.path;
      } catch {
      }
      var r3 = {
        isRoot: false,
        exists: false,
        error: 0,
        name: null,
        path: null,
        object: null,
        parentExists: false,
        parentPath: null,
        parentObject: null
      };
      try {
        var n3 = R2.lookupPath(e31, { parent: true });
        r3.parentExists = true, r3.parentPath = n3.path, r3.parentObject = n3.node, r3.name = j2.basename(e31), n3 = R2.lookupPath(e31, { follow: !t4 }), r3.exists = true, r3.path = n3.path, r3.object = n3.node, r3.name = n3.node.name, r3.isRoot = n3.path === "/";
      } catch (e32) {
        r3.error = e32.errno;
      }
      return r3;
    },
    createPath(e31, t4, n3, r3) {
      e31 = typeof e31 == "string" ? e31 : R2.getPath(e31);
      for (var i3 = t4.split("/").reverse(); i3.length; ) {
        var a3 = i3.pop();
        if (a3) {
          var o3 = j2.join2(e31, a3);
          try {
            R2.mkdir(o3);
          } catch (e32) {
            if (e32.errno != 20) throw e32;
          }
          e31 = o3;
        }
      }
      return o3;
    },
    createFile(e31, t4, n3, r3, i3) {
      var a3 = j2.join2(typeof e31 == "string" ? e31 : R2.getPath(e31), t4), o3 = Be2(r3, i3);
      return R2.create(a3, o3);
    },
    createDataFile(e31, t4, n3, r3, i3, a3) {
      var o3 = t4;
      e31 && (e31 = typeof e31 == "string" ? e31 : R2.getPath(e31), o3 = t4 ? j2.join2(e31, t4) : e31);
      var s3 = Be2(r3, i3), c3 = R2.create(o3, s3);
      if (n3) {
        n3 = ze2(n3), R2.chmod(c3, s3 | 146);
        var l3 = R2.open(c3, 577);
        R2.write(l3, n3, 0, n3.length, 0, a3), R2.close(l3), R2.chmod(c3, s3);
      }
    },
    createDevice(e31, t4, n3, r3) {
      var _a6;
      var i3 = j2.join2(typeof e31 == "string" ? e31 : R2.getPath(e31), t4), a3 = Be2(!!n3, !!r3);
      (_a6 = R2.createDevice).major ?? (_a6.major = 64);
      var o3 = R2.makedev(R2.createDevice.major++, 0);
      return R2.registerDevice(o3, {
        open(e32) {
          e32.seekable = false;
        },
        close(e32) {
          r3?.buffer?.length && r3(10);
        },
        read(e32, t5, r4, i4, a4) {
          for (var o4 = 0, s3 = 0; s3 < i4; s3++) {
            var c3;
            try {
              c3 = n3();
            } catch {
              throw new R2.ErrnoError(29);
            }
            if (c3 === void 0 && !o4) throw new R2.ErrnoError(6);
            if (c3 == null) break;
            o4++, t5[r4 + s3] = c3;
          }
          return o4 && (e32.node.atime = Date.now()), o4;
        },
        write(e32, t5, n4, i4, a4) {
          for (var o4 = 0; o4 < i4; o4++) try {
            r3(t5[n4 + o4]);
          } catch {
            throw new R2.ErrnoError(29);
          }
          return i4 && (e32.node.mtime = e32.node.ctime = Date.now()), o4;
        }
      }), R2.mkdev(i3, a3, o3);
    },
    forceLoadFile(e31) {
      if (e31.isDevice || e31.isFolder || e31.link || e31.contents) return true;
      if (globalThis.XMLHttpRequest) v2("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
      else try {
        e31.contents = u2(e31.url);
      } catch {
        throw new R2.ErrnoError(29);
      }
    },
    createLazyFile(e31, t4, n3, i3, a3) {
      class o3 {
        constructor() {
          __publicField(this, "lengthKnown", false);
          __publicField(this, "chunks", []);
        }
        get(e32) {
          if (!(e32 > this.length - 1 || e32 < 0)) {
            var t5 = e32 % this.chunkSize, n4 = e32 / this.chunkSize | 0;
            return this.getter(n4)[t5];
          }
        }
        setDataGetter(e32) {
          this.getter = e32;
        }
        cacheLength() {
          var e32 = new XMLHttpRequest();
          e32.open("HEAD", n3, false), e32.send(null), e32.status >= 200 && e32.status < 300 || e32.status === 304 || v2(`Couldn't load ${n3}. Status: ${e32.status}`);
          var t5 = Number(e32.getResponseHeader("Content-length")), r3, i4 = (r3 = e32.getResponseHeader("Accept-Ranges")) && r3 === "bytes", a4 = (r3 = e32.getResponseHeader("Content-Encoding")) && r3 === "gzip", o4 = 1048576;
          i4 || (o4 = t5);
          var s4 = (e33, r4) => {
            e33 > r4 && v2(`invalid range (${e33}, ${r4}) or no bytes requested!`), r4 > t5 - 1 && v2(`only ${t5} bytes available! programmer error!`);
            var i5 = new XMLHttpRequest();
            return i5.open("GET", n3, false), t5 !== o4 && i5.setRequestHeader("Range", `bytes=${e33}-${r4}`), i5.responseType = "arraybuffer", i5.overrideMimeType && i5.overrideMimeType("text/plain; charset=x-user-defined"), i5.send(null), i5.status >= 200 && i5.status < 300 || i5.status === 304 || v2(`Couldn't load ${n3}. Status: ${i5.status}`), i5.response === void 0 ? Ne2(i5.responseText ?? "", true) : new Uint8Array(i5.response || []);
          }, c4 = this;
          c4.setDataGetter((e33) => {
            var n4 = e33 * o4, r4 = (e33 + 1) * o4 - 1;
            return r4 = Math.min(r4, t5 - 1), c4.chunks[e33] === void 0 && (c4.chunks[e33] = s4(n4, r4)), c4.chunks[e33] === void 0 && v2("doXHR failed!"), c4.chunks[e33];
          }), (a4 || !t5) && (o4 = t5 = 1, t5 = this.getter(0).length, o4 = t5, d2("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = t5, this._chunkSize = o4, this.lengthKnown = true;
        }
        get length() {
          return this.lengthKnown || this.cacheLength(), this._length;
        }
        get chunkSize() {
          return this.lengthKnown || this.cacheLength(), this._chunkSize;
        }
      }
      if (globalThis.XMLHttpRequest) {
        r2 || v2("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
        var s3 = {
          isDevice: false,
          contents: new o3()
        };
      } else var s3 = {
        isDevice: false,
        url: n3
      };
      var c3 = R2.createFile(e31, t4, s3, i3, a3);
      s3.contents ? c3.contents = s3.contents : s3.url && (c3.contents = null, c3.url = s3.url), Object.defineProperties(c3, { usedBytes: { get: function() {
        return this.contents.length;
      } } });
      var l3 = {};
      for (let [e32, t5] of Object.entries(c3.stream_ops)) l3[e32] = (...e33) => (R2.forceLoadFile(c3), t5(...e33));
      function u3(e32, t5, n4, r3, i4) {
        var a4 = e32.node.contents;
        if (i4 >= a4.length) return 0;
        var o4 = Math.min(a4.length - i4, r3);
        if (a4.slice) for (var s4 = 0; s4 < o4; s4++) t5[n4 + s4] = a4[i4 + s4];
        else for (var s4 = 0; s4 < o4; s4++) t5[n4 + s4] = a4.get(i4 + s4);
        return o4;
      }
      return l3.read = (e32, t5, n4, r3, i4) => (R2.forceLoadFile(c3), u3(e32, t5, n4, r3, i4)), l3.mmap = (e32, t5, n4, r3, i4) => {
        R2.forceLoadFile(c3);
        var a4 = Le2(t5);
        if (!a4) throw new R2.ErrnoError(48);
        return u3(e32, b2, a4, t5, n4), {
          ptr: a4,
          allocated: true
        };
      }, c3.stream_ops = l3, c3;
    }
  }, $e2 = (e31, t4, n3) => (e31 >>>= 0, e31 ? Ae2(F2, e31, t4, n3) : ""), z2, B2, V2 = {
    currentUmask: 18,
    calculateAt(e31, t4, n3) {
      if (j2.isAbs(t4)) return t4;
      var r3 = e31 === -100 ? R2.cwd() : V2.getStreamFromFD(e31).path;
      if (t4.length == 0) {
        if (!n3) throw new R2.ErrnoError(44);
        return r3;
      }
      return r3 + "/" + t4;
    },
    writeStat(e31, t4) {
      k2[e31 >>> 2 >>> 0] = t4.dev, k2[e31 + 4 >>> 2 >>> 0] = t4.mode, k2[e31 + 8 >>> 2 >>> 0] = t4.nlink, k2[e31 + 12 >>> 2 >>> 0] = t4.uid, k2[e31 + 16 >>> 2 >>> 0] = t4.gid, k2[e31 + 20 >>> 2 >>> 0] = t4.rdev, B2[e31 + 24 >>> 3 >>> 0] = BigInt(t4.size), z2[e31 + 32 >>> 2 >>> 0] = 4096, z2[e31 + 36 >>> 2 >>> 0] = t4.blocks;
      var n3 = t4.atime.getTime(), r3 = t4.mtime.getTime(), i3 = t4.ctime.getTime();
      return B2[e31 + 40 >>> 3 >>> 0] = BigInt(Math.floor(n3 / 1e3)), k2[e31 + 48 >>> 2 >>> 0] = n3 % 1e3 * 1e3 * 1e3, B2[e31 + 56 >>> 3 >>> 0] = BigInt(Math.floor(r3 / 1e3)), k2[e31 + 64 >>> 2 >>> 0] = r3 % 1e3 * 1e3 * 1e3, B2[e31 + 72 >>> 3 >>> 0] = BigInt(Math.floor(i3 / 1e3)), k2[e31 + 80 >>> 2 >>> 0] = i3 % 1e3 * 1e3 * 1e3, B2[e31 + 88 >>> 3 >>> 0] = BigInt(t4.ino), 0;
    },
    writeStatFs(e31, t4) {
      k2[e31 + 4 >>> 2 >>> 0] = t4.bsize, k2[e31 + 60 >>> 2 >>> 0] = t4.bsize, B2[e31 + 8 >>> 3 >>> 0] = BigInt(t4.blocks), B2[e31 + 16 >>> 3 >>> 0] = BigInt(t4.bfree), B2[e31 + 24 >>> 3 >>> 0] = BigInt(t4.bavail), B2[e31 + 32 >>> 3 >>> 0] = BigInt(t4.files), B2[e31 + 40 >>> 3 >>> 0] = BigInt(t4.ffree), k2[e31 + 48 >>> 2 >>> 0] = t4.fsid, k2[e31 + 64 >>> 2 >>> 0] = t4.flags, k2[e31 + 56 >>> 2 >>> 0] = t4.namelen;
    },
    doMsync(e31, t4, n3, r3, i3) {
      if (!R2.isFile(t4.node.mode)) throw new R2.ErrnoError(43);
      if (r3 & 2) return 0;
      var a3 = F2.subarray(e31 >>> 0, e31 + n3 >>> 0);
      R2.msync(t4, a3, i3, n3, r3);
    },
    getStreamFromFD(e31) {
      return R2.getStreamChecked(e31);
    },
    varargs: void 0,
    getStr(e31) {
      return $e2(e31);
    }
  };
  function H2(e31, t4) {
    e31 >>>= 0;
    try {
      return e31 = V2.getStr(e31), R2.chmod(e31, t4), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function U2(e31) {
    try {
      var t4 = V2.getStreamFromFD(e31);
      return R2.dupStream(t4).fd;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function et2(e31, t4, n3, r3) {
    t4 >>>= 0;
    try {
      if (t4 = V2.getStr(t4), t4 = V2.calculateAt(e31, t4), n3 & -8) return -28;
      var i3 = R2.lookupPath(t4, { follow: true }).node;
      if (!i3) return -44;
      var a3 = "";
      return n3 & 4 && (a3 += "r"), n3 & 2 && (a3 += "w"), n3 & 1 && (a3 += "x"), a3 && R2.nodePermissions(i3, a3) ? -2 : 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function tt2(e31, t4, n3, r3) {
    n3 = C2(n3), r3 = C2(r3);
    try {
      if (isNaN(n3) || isNaN(r3)) return -22;
      if (t4 != 0) return -138;
      if (n3 < 0 || r3 < 0) return -28;
      if (!V2.getStreamFromFD(e31).seekable) return -70;
      var i3 = R2.fstat(e31).size, a3 = n3 + r3;
      return a3 > i3 && R2.ftruncate(e31, a3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function nt2(e31, t4) {
    try {
      return R2.fchmod(e31, t4), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  var rt2 = () => {
    var e31 = z2[V2.varargs >>> 2 >>> 0];
    return V2.varargs += 4, e31;
  }, it2 = rt2, at2;
  function W2(e31, t4, n3) {
    n3 >>>= 0, V2.varargs = n3;
    try {
      var r3 = V2.getStreamFromFD(e31);
      switch (t4) {
        case 0:
          var i3 = rt2();
          if (i3 < 0) return -28;
          for (; R2.streams[i3]; ) i3++;
          return R2.dupStream(r3, i3).fd;
        case 1:
        case 2:
          return 0;
        case 3:
          return r3.flags;
        case 4:
          var i3 = rt2(), a3 = 289792;
          return r3.flags = r3.flags & ~a3 | i3 & a3, 0;
        case 12:
          var i3 = it2(), o3 = 0;
          return at2[i3 + o3 >>> 1 >>> 0] = 2, 0;
        case 13:
        case 14:
          return 0;
      }
      return -28;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function ot2(e31, t4) {
    t4 >>>= 0;
    try {
      return V2.writeStat(t4, R2.fstat(e31));
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  var st2 = (e31, t4, n3) => Me2(e31, F2, t4, n3);
  function ct2(e31, t4) {
    e31 >>>= 0, t4 >>>= 0;
    try {
      if (!t4) return -28;
      var n3 = R2.cwd(), r3 = N2(n3) + 1;
      return t4 < r3 ? -68 : (st2(n3, e31, t4), r3);
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function lt2(e31, t4, n3) {
    t4 >>>= 0, n3 >>>= 0;
    try {
      var r3 = V2.getStreamFromFD(e31);
      r3.getdents || (r3.getdents = R2.readdir(r3.path));
      for (var i3 = 280, a3 = 0, o3 = R2.llseek(r3, 0, 1), s3 = Math.floor(o3 / i3), c3 = Math.min(r3.getdents.length, s3 + Math.floor(n3 / i3)), l3 = s3; l3 < c3; l3++) {
        var u3, d3, f3 = r3.getdents[l3];
        if (f3 === ".") u3 = r3.node.id, d3 = 4;
        else if (f3 === "..") u3 = R2.lookupPath(r3.path, { parent: true }).node.id, d3 = 4;
        else {
          var p3;
          try {
            p3 = R2.lookupNode(r3.node, f3);
          } catch (e32) {
            if (e32?.errno === 28) continue;
            throw e32;
          }
          u3 = p3.id, d3 = R2.isChrdev(p3.mode) ? 2 : R2.isDir(p3.mode) ? 4 : R2.isLink(p3.mode) ? 10 : 8;
        }
        B2[t4 + a3 >>> 3 >>> 0] = BigInt(u3), B2[t4 + a3 + 8 >>> 3 >>> 0] = BigInt((l3 + 1) * i3), at2[t4 + a3 + 16 >>> 1 >>> 0] = 280, b2[t4 + a3 + 18 >>> 0] = d3, st2(f3, t4 + a3 + 19, 256), a3 += i3;
      }
      return R2.llseek(r3, l3 * i3, 0), a3;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function ut2(e31, t4, n3) {
    n3 >>>= 0, V2.varargs = n3;
    try {
      var r3 = V2.getStreamFromFD(e31);
      switch (t4) {
        case 21509:
          return r3.tty ? 0 : -59;
        case 21505:
          if (!r3.tty) return -59;
          if (r3.tty.ops.ioctl_tcgets) {
            var i3 = r3.tty.ops.ioctl_tcgets(r3), a3 = it2();
            z2[a3 >>> 2 >>> 0] = i3.c_iflag || 0, z2[a3 + 4 >>> 2 >>> 0] = i3.c_oflag || 0, z2[a3 + 8 >>> 2 >>> 0] = i3.c_cflag || 0, z2[a3 + 12 >>> 2 >>> 0] = i3.c_lflag || 0;
            for (var o3 = 0; o3 < 32; o3++) b2[a3 + o3 + 17 >>> 0] = i3.c_cc[o3] || 0;
            return 0;
          }
          return 0;
        case 21510:
        case 21511:
        case 21512:
          return r3.tty ? 0 : -59;
        case 21506:
        case 21507:
        case 21508:
          if (!r3.tty) return -59;
          if (r3.tty.ops.ioctl_tcsets) {
            for (var a3 = it2(), s3 = z2[a3 >>> 2 >>> 0], c3 = z2[a3 + 4 >>> 2 >>> 0], l3 = z2[a3 + 8 >>> 2 >>> 0], u3 = z2[a3 + 12 >>> 2 >>> 0], d3 = [], o3 = 0; o3 < 32; o3++) d3.push(b2[a3 + o3 + 17 >>> 0]);
            return r3.tty.ops.ioctl_tcsets(r3.tty, t4, {
              c_iflag: s3,
              c_oflag: c3,
              c_cflag: l3,
              c_lflag: u3,
              c_cc: d3
            });
          }
          return 0;
        case 21519:
          if (!r3.tty) return -59;
          var a3 = it2();
          return z2[a3 >>> 2 >>> 0] = 0, 0;
        case 21520:
          return r3.tty ? -28 : -59;
        case 21537:
        case 21531:
          var a3 = it2();
          return R2.ioctl(r3, t4, a3);
        case 21523:
          if (!r3.tty) return -59;
          if (r3.tty.ops.ioctl_tiocgwinsz) {
            var f3 = r3.tty.ops.ioctl_tiocgwinsz(r3.tty), a3 = it2();
            at2[a3 >>> 1 >>> 0] = f3[0], at2[a3 + 2 >>> 1 >>> 0] = f3[1];
          }
          return 0;
        case 21524:
          return r3.tty ? 0 : -59;
        case 21515:
          return r3.tty ? 0 : -59;
        default:
          return -28;
      }
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function dt2(e31, t4) {
    e31 >>>= 0, t4 >>>= 0;
    try {
      return e31 = V2.getStr(e31), V2.writeStat(t4, R2.lstat(e31));
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function ft2(e31, t4, n3, r3) {
    t4 >>>= 0, n3 >>>= 0;
    try {
      t4 = V2.getStr(t4);
      var i3 = r3 & 256, a3 = r3 & 4096;
      return r3 &= -6401, t4 = V2.calculateAt(e31, t4, a3), V2.writeStat(n3, i3 ? R2.lstat(t4) : R2.stat(t4));
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function pt2(e31, t4, n3, r3) {
    t4 >>>= 0, r3 >>>= 0, V2.varargs = r3;
    try {
      t4 = V2.getStr(t4), t4 = V2.calculateAt(e31, t4);
      var i3 = r3 ? rt2() : 0;
      return n3 & 64 && (i3 &= ~V2.currentUmask), R2.open(t4, n3, i3).fd;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function mt2(e31, t4, n3, r3) {
    t4 >>>= 0, n3 >>>= 0, r3 >>>= 0;
    try {
      if (t4 = V2.getStr(t4), t4 = V2.calculateAt(e31, t4), r3 <= 0) return -28;
      var i3 = R2.readlink(t4), a3 = Math.min(r3, N2(i3)), o3 = b2[n3 + a3 >>> 0];
      return st2(i3, n3, r3 + 1), b2[n3 + a3 >>> 0] = o3, a3;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function ht2(e31, t4, n3, r3) {
    t4 >>>= 0, r3 >>>= 0;
    try {
      return t4 = V2.getStr(t4), r3 = V2.getStr(r3), t4 = V2.calculateAt(e31, t4), r3 = V2.calculateAt(n3, r3), R2.rename(t4, r3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function gt2(e31) {
    e31 >>>= 0;
    try {
      return e31 = V2.getStr(e31), R2.rmdir(e31), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function _t2(e31, t4) {
    e31 >>>= 0, t4 >>>= 0;
    try {
      return e31 = V2.getStr(e31), V2.writeStat(t4, R2.stat(e31));
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function vt2(e31, t4, n3) {
    e31 >>>= 0, n3 >>>= 0;
    try {
      return e31 = V2.getStr(e31), n3 = V2.getStr(n3), n3 = V2.calculateAt(t4, n3), R2.symlink(e31, n3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function yt2(e31, t4, n3) {
    t4 >>>= 0;
    try {
      if (t4 = V2.getStr(t4), t4 = V2.calculateAt(e31, t4), !n3) R2.unlink(t4);
      else if (n3 === 512) R2.rmdir(t4);
      else return -28;
      return 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  var bt2 = () => v2(""), xt2 = {}, St2 = (e31) => {
    for (; e31.length; ) {
      var t4 = e31.pop();
      e31.pop()(t4);
    }
  };
  function Ct2(e31) {
    return this.fromWireType(k2[e31 >>> 2 >>> 0]);
  }
  var wt2 = {}, Tt2 = {}, Et2 = {};
  class Dt2 extends Error {
    constructor(e31) {
      super(e31), this.name = "InternalError";
    }
  }
  var Ot2 = (e31) => {
    throw new Dt2(e31);
  }, kt2 = (e31, t4, n3) => {
    e31.forEach((e32) => Et2[e32] = t4);
    function r3(t5) {
      var r4 = n3(t5);
      r4.length !== e31.length && Ot2("Mismatched type converter count");
      for (var i4 = 0; i4 < e31.length; ++i4) jt2(e31[i4], r4[i4]);
    }
    var i3 = Array(t4.length), a3 = [], o3 = 0;
    for (let [e32, n4] of t4.entries()) Tt2.hasOwnProperty(n4) ? i3[e32] = Tt2[n4] : (a3.push(n4), wt2.hasOwnProperty(n4) || (wt2[n4] = []), wt2[n4].push(() => {
      i3[e32] = Tt2[n4], ++o3, o3 === a3.length && r3(i3);
    }));
    a3.length === 0 && r3(i3);
  }, At2 = function(e31) {
    e31 >>>= 0;
    var t4 = xt2[e31];
    delete xt2[e31];
    var n3 = t4.rawConstructor, r3 = t4.rawDestructor, i3 = t4.fields, a3 = i3.map((e32) => e32.getterReturnType).concat(i3.map((e32) => e32.setterArgumentType));
    kt2([e31], a3, (e32) => {
      var a4 = {};
      for (var [o3, s3] of i3.entries()) {
        let t5 = e32[o3], n4 = s3.getter, r4 = s3.getterContext, c3 = e32[o3 + i3.length], l3 = s3.setter, u3 = s3.setterContext;
        a4[s3.fieldName] = {
          read: (e33) => t5.fromWireType(n4(r4, e33)),
          write: (e33, t6) => {
            var n5 = [];
            l3(u3, e33, c3.toWireType(n5, t6)), St2(n5);
          },
          optional: t5.optional
        };
      }
      return [{
        name: t4.name,
        fromWireType: (e33) => {
          var t5 = {};
          for (var n4 in a4) t5[n4] = a4[n4].read(e33);
          return r3(e33), t5;
        },
        toWireType: (e33, t5) => {
          for (var i4 in a4) if (!(i4 in t5) && !a4[i4].optional) throw TypeError(`Missing field: "${i4}"`);
          var o4 = n3();
          for (i4 in a4) a4[i4].write(o4, t5[i4]);
          return e33 !== null && e33.push(r3, o4), o4;
        },
        readValueFromPointer: Ct2,
        destructorFunction: r3
      }];
    });
  }, G2 = (e31) => {
    e31 >>>= 0;
    for (var t4 = ""; ; ) {
      var n3 = F2[e31++ >>> 0];
      if (!n3) return t4;
      t4 += String.fromCharCode(n3);
    }
  };
  class K2 extends Error {
    constructor(e31) {
      super(e31), this.name = "BindingError";
    }
  }
  var q2 = (e31) => {
    throw new K2(e31);
  };
  function J2(e31, t4, n3 = {}) {
    var r3 = t4.name;
    if (e31 || q2(`type "${r3}" must have a positive integer typeid pointer`), Tt2.hasOwnProperty(e31)) {
      if (n3.ignoreDuplicateRegistrations) return;
      q2(`Cannot register type '${r3}' twice`);
    }
    if (Tt2[e31] = t4, delete Et2[e31], wt2.hasOwnProperty(e31)) {
      var i3 = wt2[e31];
      delete wt2[e31], i3.forEach((e32) => e32());
    }
  }
  function jt2(e31, t4, n3 = {}) {
    return J2(e31, t4, n3);
  }
  var Y2, Mt2, Nt2 = (e31, t4, n3) => {
    switch (t4) {
      case 1:
        return n3 ? (e32) => b2[e32 >>> 0] : (e32) => F2[e32 >>> 0];
      case 2:
        return n3 ? (e32) => at2[e32 >>> 1 >>> 0] : (e32) => Y2[e32 >>> 1 >>> 0];
      case 4:
        return n3 ? (e32) => z2[e32 >>> 2 >>> 0] : (e32) => k2[e32 >>> 2 >>> 0];
      case 8:
        return n3 ? (e32) => B2[e32 >>> 3 >>> 0] : (e32) => Mt2[e32 >>> 3 >>> 0];
      default:
        throw TypeError(`invalid integer width (${t4}): ${e31}`);
    }
  }, Pt2 = function(e31, t4, n3, r3, i3) {
    e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, t4 = G2(t4);
    let a3 = r3 === 0n, o3 = (e32) => e32;
    if (a3) {
      let e32 = n3 * 8;
      o3 = (t5) => BigInt.asUintN(e32, t5), i3 = o3(i3);
    }
    jt2(e31, {
      name: t4,
      fromWireType: o3,
      toWireType: (e32, t5) => (typeof t5 == "number" && (t5 = BigInt(t5)), t5),
      readValueFromPointer: Nt2(t4, n3, !a3),
      destructorFunction: null
    });
  };
  function Ft2(e31, t4, n3, r3) {
    e31 >>>= 0, t4 >>>= 0, t4 = G2(t4), jt2(e31, {
      name: t4,
      fromWireType: function(e32) {
        return !!e32;
      },
      toWireType: function(e32, t5) {
        return t5 ? n3 : r3;
      },
      readValueFromPointer: function(e32) {
        return this.fromWireType(F2[e32 >>> 0]);
      },
      destructorFunction: null
    });
  }
  var It2 = (e31) => ({
    count: e31.count,
    deleteScheduled: e31.deleteScheduled,
    preservePointerOnDelete: e31.preservePointerOnDelete,
    ptr: e31.ptr,
    ptrType: e31.ptrType,
    smartPtr: e31.smartPtr,
    smartPtrType: e31.smartPtrType
  }), Lt2 = (e31) => {
    function t4(e32) {
      return e32.$$.ptrType.registeredClass.name;
    }
    q2(t4(e31) + " instance already deleted");
  }, Rt2 = false, zt2 = (e31) => {
  }, Bt2 = (e31) => {
    e31.smartPtr ? e31.smartPtrType.rawDestructor(e31.smartPtr) : e31.ptrType.registeredClass.rawDestructor(e31.ptr);
  }, Vt2 = (e31) => {
    --e31.count.value, e31.count.value === 0 && Bt2(e31);
  }, Ht2 = (e31) => globalThis.FinalizationRegistry ? (Rt2 = new FinalizationRegistry((e32) => {
    Vt2(e32.$$);
  }), Ht2 = (e32) => {
    var t4 = e32.$$;
    if (t4.smartPtr) {
      var n3 = { $$: t4 };
      Rt2.register(e32, n3, e32);
    }
    return e32;
  }, zt2 = (e32) => Rt2.unregister(e32), Ht2(e31)) : (Ht2 = (e32) => e32, e31), Ut2 = [], Wt2 = () => {
    for (; Ut2.length; ) {
      var e31 = Ut2.pop();
      e31.$$.deleteScheduled = false, e31.delete();
    }
  }, Gt2, Kt2 = () => {
    let e31 = qt2.prototype;
    Object.assign(e31, {
      isAliasOf(e32) {
        if (!(this instanceof qt2) || !(e32 instanceof qt2)) return false;
        var t5 = this.$$.ptrType.registeredClass, n3 = this.$$.ptr;
        e32.$$ = e32.$$;
        for (var r3 = e32.$$.ptrType.registeredClass, i3 = e32.$$.ptr; t5.baseClass; ) n3 = t5.upcast(n3), t5 = t5.baseClass;
        for (; r3.baseClass; ) i3 = r3.upcast(i3), r3 = r3.baseClass;
        return t5 === r3 && n3 === i3;
      },
      clone() {
        if (this.$$.ptr || Lt2(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
        var e32 = Ht2(Object.create(Object.getPrototypeOf(this), { $$: { value: It2(this.$$) } }));
        return e32.$$.count.value += 1, e32.$$.deleteScheduled = false, e32;
      },
      delete() {
        this.$$.ptr || Lt2(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && q2("Object already scheduled for deletion"), zt2(this), Vt2(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
      },
      isDeleted() {
        return !this.$$.ptr;
      },
      deleteLater() {
        return this.$$.ptr || Lt2(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && q2("Object already scheduled for deletion"), Ut2.push(this), Ut2.length === 1 && Gt2 && Gt2(Wt2), this.$$.deleteScheduled = true, this;
      }
    });
    let t4 = Symbol.dispose;
    t4 && (e31[t4] = e31.delete);
  };
  function qt2() {
  }
  var Jt2 = (e31, t4) => Object.defineProperty(t4, "name", { value: e31 }), Yt2 = {}, Xt2 = (e31, t4, n3) => {
    if (e31[t4].overloadTable === void 0) {
      var r3 = e31[t4];
      e31[t4] = function(...r4) {
        return e31[t4].overloadTable.hasOwnProperty(r4.length) || q2(`Function '${n3}' called with an invalid number of arguments (${r4.length}) - expects one of (${e31[t4].overloadTable})!`), e31[t4].overloadTable[r4.length].apply(this, r4);
      }, e31[t4].overloadTable = [], e31[t4].overloadTable[r3.argCount] = r3;
    }
  }, Zt2 = (e31, n3, r3) => {
    t3.hasOwnProperty(e31) ? ((r3 === void 0 || t3[e31].overloadTable !== void 0 && t3[e31].overloadTable[r3] !== void 0) && q2(`Cannot register public name '${e31}' twice`), Xt2(t3, e31, e31), t3[e31].overloadTable.hasOwnProperty(r3) && q2(`Cannot register multiple overloads of a function with the same number of arguments (${r3})!`), t3[e31].overloadTable[r3] = n3) : (t3[e31] = n3, t3[e31].argCount = r3);
  }, Qt2 = 48, $t2 = 57, en2 = (e31) => {
    e31 = e31.replace(/[^a-zA-Z0-9_]/g, "$");
    var t4 = e31.charCodeAt(0);
    return t4 >= Qt2 && t4 <= $t2 ? `_${e31}` : e31;
  };
  function tn2(e31, t4, n3, r3, i3, a3, o3, s3) {
    this.name = e31, this.constructor = t4, this.instancePrototype = n3, this.rawDestructor = r3, this.baseClass = i3, this.getActualType = a3, this.upcast = o3, this.downcast = s3, this.pureVirtualFunctions = [];
  }
  var nn2 = (e31, t4, n3) => {
    for (; t4 !== n3; ) t4.upcast || q2(`Expected null or instance of ${n3.name}, got an instance of ${t4.name}`), e31 = t4.upcast(e31), t4 = t4.baseClass;
    return e31;
  }, rn2 = (e31) => {
    if (e31 === null) return "null";
    var t4 = typeof e31;
    return t4 === "object" || t4 === "array" || t4 === "function" ? e31.toString() : "" + e31;
  };
  function an2(e31, t4) {
    if (t4 === null) return this.isReference && q2(`null is not a valid ${this.name}`), 0;
    t4.$$ || q2(`Cannot pass "${rn2(t4)}" as a ${this.name}`), t4.$$.ptr || q2(`Cannot pass deleted object as a pointer of type ${this.name}`);
    var n3 = t4.$$.ptrType.registeredClass;
    return nn2(t4.$$.ptr, n3, this.registeredClass);
  }
  function on2(e31, t4) {
    var n3;
    if (t4 === null) return this.isReference && q2(`null is not a valid ${this.name}`), this.isSmartPointer ? (n3 = this.rawConstructor(), e31 !== null && e31.push(this.rawDestructor, n3), n3) : 0;
    t4 && t4.$$ || q2(`Cannot pass "${rn2(t4)}" as a ${this.name}`), t4.$$.ptr || q2(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && t4.$$.ptrType.isConst && q2(`Cannot convert argument of type ${t4.$$.smartPtrType ? t4.$$.smartPtrType.name : t4.$$.ptrType.name} to parameter type ${this.name}`);
    var r3 = t4.$$.ptrType.registeredClass;
    if (n3 = nn2(t4.$$.ptr, r3, this.registeredClass), this.isSmartPointer) switch (t4.$$.smartPtr === void 0 && q2("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
      case 0:
        t4.$$.smartPtrType === this ? n3 = t4.$$.smartPtr : q2(`Cannot convert argument of type ${t4.$$.smartPtrType ? t4.$$.smartPtrType.name : t4.$$.ptrType.name} to parameter type ${this.name}`);
        break;
      case 1:
        n3 = t4.$$.smartPtr;
        break;
      case 2:
        if (t4.$$.smartPtrType === this) n3 = t4.$$.smartPtr;
        else {
          var i3 = t4.clone();
          n3 = this.rawShare(n3, Z.toHandle(() => i3.delete())), e31 !== null && e31.push(this.rawDestructor, n3);
        }
        break;
      default:
        q2("Unsupported sharing policy");
    }
    return n3;
  }
  function sn2(e31, t4) {
    if (t4 === null) return this.isReference && q2(`null is not a valid ${this.name}`), 0;
    t4.$$ || q2(`Cannot pass "${rn2(t4)}" as a ${this.name}`), t4.$$.ptr || q2(`Cannot pass deleted object as a pointer of type ${this.name}`), t4.$$.ptrType.isConst && q2(`Cannot convert argument of type ${t4.$$.ptrType.name} to parameter type ${this.name}`);
    var n3 = t4.$$.ptrType.registeredClass;
    return nn2(t4.$$.ptr, n3, this.registeredClass);
  }
  var cn2 = (e31, t4, n3) => {
    if (t4 === n3) return e31;
    if (n3.baseClass === void 0) return null;
    var r3 = cn2(e31, t4, n3.baseClass);
    return r3 === null ? null : n3.downcast(r3);
  }, ln2 = {}, un2 = (e31, t4) => {
    for (t4 === void 0 && q2("ptr should not be undefined"); e31.baseClass; ) t4 = e31.upcast(t4), e31 = e31.baseClass;
    return t4;
  }, dn = (e31, t4) => (t4 = un2(e31, t4), ln2[t4]), fn = (e31, t4) => (t4.ptrType && t4.ptr || Ot2("makeClassHandle requires ptr and ptrType"), !!t4.smartPtrType != !!t4.smartPtr && Ot2("Both smartPtrType and smartPtr must be specified"), t4.count = { value: 1 }, Ht2(Object.create(e31, { $$: {
    value: t4,
    writable: true
  } })));
  function pn(e31) {
    var t4 = this.getPointee(e31);
    if (!t4) return this.destructor(e31), null;
    var n3 = dn(this.registeredClass, t4);
    if (n3 !== void 0) {
      if (n3.$$.count.value === 0) return n3.$$.ptr = t4, n3.$$.smartPtr = e31, n3.clone();
      var r3 = n3.clone();
      return this.destructor(e31), r3;
    }
    function i3() {
      return this.isSmartPointer ? fn(this.registeredClass.instancePrototype, {
        ptrType: this.pointeeType,
        ptr: t4,
        smartPtrType: this,
        smartPtr: e31
      }) : fn(this.registeredClass.instancePrototype, {
        ptrType: this,
        ptr: e31
      });
    }
    var a3 = Yt2[this.registeredClass.getActualType(t4)];
    if (!a3) return i3.call(this);
    var o3 = this.isConst ? a3.constPointerType : a3.pointerType, s3 = cn2(t4, this.registeredClass, o3.registeredClass);
    return s3 === null ? i3.call(this) : this.isSmartPointer ? fn(o3.registeredClass.instancePrototype, {
      ptrType: o3,
      ptr: s3,
      smartPtrType: this,
      smartPtr: e31
    }) : fn(o3.registeredClass.instancePrototype, {
      ptrType: o3,
      ptr: s3
    });
  }
  var mn = () => {
    Object.assign(hn.prototype, {
      getPointee(e31) {
        return this.rawGetPointee && (e31 = this.rawGetPointee(e31)), e31;
      },
      destructor(e31) {
        this.rawDestructor?.(e31);
      },
      readValueFromPointer: Ct2,
      fromWireType: pn
    });
  };
  function hn(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3) {
    this.name = e31, this.registeredClass = t4, this.isReference = n3, this.isConst = r3, this.isSmartPointer = i3, this.pointeeType = a3, this.sharingPolicy = o3, this.rawGetPointee = s3, this.rawConstructor = c3, this.rawShare = l3, this.rawDestructor = u3, !i3 && t4.baseClass === void 0 ? r3 ? (this.toWireType = an2, this.destructorFunction = null) : (this.toWireType = sn2, this.destructorFunction = null) : this.toWireType = on2;
  }
  var gn = (e31, n3, r3) => {
    t3.hasOwnProperty(e31) || Ot2("Replacing nonexistent public symbol"), t3[e31].overloadTable !== void 0 && r3 !== void 0 ? t3[e31].overloadTable[r3] = n3 : (t3[e31] = n3, t3[e31].argCount = r3);
  }, _n = (e31, t4, n3 = [], r3 = false) => {
    var i3 = T2(t4)(...n3);
    function a3(t5) {
      return e31[0] == "p" ? t5 >>> 0 : t5;
    }
    return a3(i3);
  }, vn = (e31, t4, n3 = false) => (...r3) => _n(e31, t4, r3, n3), X = (e31, t4, n3 = false) => {
    e31 = G2(e31);
    function r3() {
      return e31.includes("p") ? vn(e31, t4, n3) : T2(t4);
    }
    var i3 = r3();
    return typeof i3 != "function" && q2(`unknown function pointer with signature ${e31}: ${t4}`), i3;
  };
  class yn extends Error {
  }
  var bn = (e31) => {
    var t4 = yi(e31), n3 = G2(t4);
    return Q(t4), n3;
  }, xn = (e31, t4) => {
    var n3 = [], r3 = {};
    function i3(e32) {
      r3[e32] || Tt2[e32] || (Et2[e32] ? Et2[e32].forEach(i3) : (n3.push(e32), r3[e32] = true));
    }
    throw t4.forEach(i3), new yn(`${e31}: ` + n3.map(bn).join([", "]));
  };
  function Sn(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3, f3) {
    e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, r3 >>>= 0, i3 >>>= 0, a3 >>>= 0, o3 >>>= 0, s3 >>>= 0, c3 >>>= 0, l3 >>>= 0, u3 >>>= 0, d3 >>>= 0, f3 >>>= 0, u3 = G2(u3), a3 = X(i3, a3), s3 && (s3 = X(o3, s3)), l3 && (l3 = X(c3, l3)), f3 = X(d3, f3);
    var p3 = en2(u3);
    Zt2(p3, function() {
      xn(`Cannot construct ${u3} due to unbound types`, [r3]);
    }), kt2([
      e31,
      t4,
      n3
    ], r3 ? [r3] : [], (t5) => {
      var _a6;
      t5 = t5[0];
      var n4, i4;
      r3 ? (n4 = t5.registeredClass, i4 = n4.instancePrototype) : i4 = qt2.prototype;
      var o4 = Jt2(u3, function(...e32) {
        if (Object.getPrototypeOf(this) !== c4) throw new K2(`Use 'new' to construct ${u3}`);
        if (d4.constructor_body === void 0) throw new K2(`${u3} has no accessible constructor`);
        var t6 = d4.constructor_body[e32.length];
        if (t6 === void 0) throw new K2(`Tried to invoke ctor of ${u3} with invalid number of parameters (${e32.length}) - expected (${Object.keys(d4.constructor_body).toString()}) parameters instead!`);
        return t6.apply(this, e32);
      }), c4 = Object.create(i4, { constructor: { value: o4 } });
      o4.prototype = c4;
      var d4 = new tn2(u3, o4, c4, f3, n4, a3, s3, l3);
      d4.baseClass && ((_a6 = d4.baseClass).__derivedClasses ?? (_a6.__derivedClasses = []), d4.baseClass.__derivedClasses.push(d4));
      var m3 = new hn(u3, d4, true, false, false), h3 = new hn(u3 + "*", d4, false, false, false), g3 = new hn(u3 + " const*", d4, false, true, false);
      return Yt2[e31] = {
        pointerType: h3,
        constPointerType: g3
      }, gn(p3, o4), [
        m3,
        h3,
        g3
      ];
    });
  }
  var Cn = [], wn = [
    0,
    1,
    ,
    1,
    null,
    1,
    true,
    1,
    false,
    1
  ], Tn = [];
  function En(e31) {
    if (e31 >>>= 0, e31 > 9 && --wn[e31 + 1] === 0) {
      var t4 = wn[e31];
      wn[e31] = void 0;
      var n3 = Tn[e31];
      n3 && (Tn[e31] = void 0, n3(t4)), Cn.push(e31);
    }
  }
  var Z = {
    toValue: (e31) => (e31 || q2(`Cannot use deleted val. handle = ${e31}`), wn[e31]),
    toHandle: (e31) => {
      switch (e31) {
        case void 0:
          return 2;
        case null:
          return 4;
        case true:
          return 6;
        case false:
          return 8;
        default: {
          let t4 = Cn.pop() || wn.length;
          return wn[t4] = e31, wn[t4 + 1] = 1, t4;
        }
      }
    }
  }, Dn = {
    name: "emscripten::val",
    fromWireType: (e31) => {
      var t4 = Z.toValue(e31);
      return En(e31), t4;
    },
    toWireType: (e31, t4) => Z.toHandle(t4),
    readValueFromPointer: Ct2,
    destructorFunction: null
  };
  function On(e31) {
    return e31 >>>= 0, jt2(e31, Dn);
  }
  var kn = (e31, t4, n3) => {
    switch (t4) {
      case 1:
        return n3 ? function(e32) {
          return this.fromWireType(b2[e32 >>> 0]);
        } : function(e32) {
          return this.fromWireType(F2[e32 >>> 0]);
        };
      case 2:
        return n3 ? function(e32) {
          return this.fromWireType(at2[e32 >>> 1 >>> 0]);
        } : function(e32) {
          return this.fromWireType(Y2[e32 >>> 1 >>> 0]);
        };
      case 4:
        return n3 ? function(e32) {
          return this.fromWireType(z2[e32 >>> 2 >>> 0]);
        } : function(e32) {
          return this.fromWireType(k2[e32 >>> 2 >>> 0]);
        };
      default:
        throw TypeError(`invalid integer width (${t4}): ${e31}`);
    }
  };
  function An(e31) {
    return e31 ? e31 === 1 ? "number" : "string" : "object";
  }
  function jn(e31, n3, r3, i3, a3) {
    e31 >>>= 0, n3 >>>= 0, r3 >>>= 0, n3 = G2(n3);
    let o3 = An(a3);
    switch (o3) {
      case "object": {
        let t4 = function() {
        };
        t4.values = {}, jt2(e31, {
          name: n3,
          constructor: t4,
          valueType: o3,
          fromWireType: function(e32) {
            return this.constructor.values[e32];
          },
          toWireType: (e32, t5) => t5.value,
          readValueFromPointer: kn(n3, r3, i3),
          destructorFunction: null
        }), Zt2(n3, t4);
        break;
      }
      case "number":
        var s3 = {};
        jt2(e31, {
          name: n3,
          keysMap: s3,
          valueType: o3,
          fromWireType: (e32) => e32,
          toWireType: (e32, t4) => t4,
          readValueFromPointer: kn(n3, r3, i3),
          destructorFunction: null
        }), Zt2(n3, s3), delete t3[n3].argCount;
        break;
      case "string":
        var c3 = {}, l3 = {}, s3 = {};
        jt2(e31, {
          name: n3,
          valuesMap: c3,
          reverseMap: l3,
          keysMap: s3,
          valueType: o3,
          fromWireType: function(e32) {
            return this.reverseMap[e32];
          },
          toWireType: function(e32, t4) {
            return this.valuesMap[t4];
          },
          readValueFromPointer: kn(n3, r3, i3),
          destructorFunction: null
        }), Zt2(n3, s3), delete t3[n3].argCount;
    }
  }
  var Mn = (e31, t4) => {
    var n3 = Tt2[e31];
    return n3 === void 0 && q2(`${t4} has unknown type ${bn(e31)}`), n3;
  };
  function Nn(e31, t4, n3) {
    e31 >>>= 0, t4 >>>= 0;
    var r3 = Mn(e31, "enum");
    switch (t4 = G2(t4), r3.valueType) {
      case "object":
        var i3 = r3.constructor, a3 = Object.create(r3.constructor.prototype, {
          value: { value: n3 },
          constructor: { value: Jt2(`${r3.name}_${t4}`, function() {
          }) }
        });
        i3.values[n3] = a3, i3[t4] = a3;
        break;
      case "number":
        r3.keysMap[t4] = n3;
        break;
      case "string":
        r3.valuesMap[t4] = n3, r3.reverseMap[n3] = t4, r3.keysMap[t4] = t4;
    }
  }
  var Pn, Fn, In = (e31, t4) => {
    switch (t4) {
      case 4:
        return function(e32) {
          return this.fromWireType(Pn[e32 >>> 2 >>> 0]);
        };
      case 8:
        return function(e32) {
          return this.fromWireType(Fn[e32 >>> 3 >>> 0]);
        };
      default:
        throw TypeError(`invalid float width (${t4}): ${e31}`);
    }
  }, Ln = function(e31, t4, n3) {
    e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, t4 = G2(t4), jt2(e31, {
      name: t4,
      fromWireType: (e32) => e32,
      toWireType: (e32, t5) => t5,
      readValueFromPointer: In(t4, n3),
      destructorFunction: null
    });
  };
  function Rn(e31) {
    for (var t4 = 1; t4 < e31.length; ++t4) if (e31[t4] !== null && e31[t4].destructorFunction === void 0) return true;
    return false;
  }
  var zn = {
    ftf: function(e31, t4, n3, r3, i3, a3, o3) {
      return function() {
        return a3(n3(r3));
      };
    },
    ftft: function(e31, t4, n3, r3, i3, a3, o3, s3, c3) {
      return function(e32) {
        var t5 = s3(null, e32), i4 = n3(r3, t5);
        return c3(t5), a3(i4);
      };
    },
    ftfn: function(e31, t4, n3, r3, i3, a3, o3, s3) {
      return function(e32) {
        return a3(n3(r3, s3(null, e32)));
      };
    },
    ftfnn: function(e31, t4, n3, r3, i3, a3, o3, s3, c3) {
      return function(e32, t5) {
        return a3(n3(r3, s3(null, e32), c3(null, t5)));
      };
    },
    fffn: function(e31, t4, n3, r3, i3, a3, o3, s3) {
      return function(e32) {
        n3(r3, s3(null, e32));
      };
    },
    ftfnnn: function(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
      return function(e32, t5, i4) {
        return a3(n3(r3, s3(null, e32), c3(null, t5), l3(null, i4)));
      };
    },
    ftfnt: function(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
      return function(e32, t5) {
        var i4 = s3(null, e32), o4 = c3(null, t5), u3 = n3(r3, i4, o4);
        return l3(o4), a3(u3);
      };
    }
  };
  function Bn(e31, t4, n3, r3) {
    let i3 = [
      t4 ? "t" : "f",
      n3 ? "t" : "f",
      r3 ? "t" : "f"
    ];
    for (let n4 = t4 ? 1 : 2; n4 < e31.length; ++n4) {
      let t5 = e31[n4], r4 = "";
      r4 = t5.destructorFunction === void 0 ? "u" : t5.destructorFunction === null ? "n" : "t", i3.push(r4);
    }
    return i3.join("");
  }
  function Vn(e31, t4, n3, r3, i3, a3) {
    var o3 = t4.length;
    o3 < 2 && q2("argTypes array size mismatch! Must at least get return value and receiver (this) types!");
    for (var s3 = t4[1] !== null && n3 !== null, c3 = Rn(t4), l3 = !t4[0].isVoid, u3 = t4[0], d3 = t4[1], f3 = [
      e31,
      q2,
      r3,
      i3,
      St2,
      u3.fromWireType.bind(u3),
      d3?.toWireType.bind(d3)
    ], p3 = 2; p3 < o3; ++p3) {
      var m3 = t4[p3];
      f3.push(m3.toWireType.bind(m3));
    }
    if (!c3) for (var p3 = s3 ? 1 : 2; p3 < t4.length; ++p3) t4[p3].destructorFunction !== null && f3.push(t4[p3].destructorFunction);
    return Jt2(e31, zn[Bn(t4, s3, l3, a3)](...f3));
  }
  var Hn = (e31, t4) => {
    for (var n3 = [], r3 = 0; r3 < e31; r3++) n3.push(k2[t4 + r3 * 4 >>> 2 >>> 0]);
    return n3;
  }, Un = (e31) => {
    e31 = e31.trim();
    let t4 = e31.indexOf("(");
    return t4 === -1 ? e31 : e31.slice(0, t4);
  };
  function Wn(e31, t4, n3, r3, i3, a3, o3, s3) {
    e31 >>>= 0, n3 >>>= 0, r3 >>>= 0, i3 >>>= 0, a3 >>>= 0;
    var c3 = Hn(t4, n3);
    e31 = G2(e31), e31 = Un(e31), i3 = X(r3, i3, o3), Zt2(e31, function() {
      xn(`Cannot call ${e31} due to unbound types`, c3);
    }, t4 - 1), kt2([], c3, (n4) => {
      var r4 = [n4[0], null].concat(n4.slice(1));
      return gn(e31, Vn(e31, r4, null, i3, a3, o3), t4 - 1), [];
    });
  }
  var Gn = function(e31, t4, n3, r3, i3) {
    e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, t4 = G2(t4);
    let a3 = r3 === 0, o3 = (e32) => e32;
    if (a3) {
      var s3 = 32 - 8 * n3;
      o3 = (e32) => e32 << s3 >>> s3, i3 = o3(i3);
    }
    jt2(e31, {
      name: t4,
      fromWireType: o3,
      toWireType: (e32, t5) => t5,
      readValueFromPointer: Nt2(t4, n3, r3 !== 0),
      destructorFunction: null
    });
  };
  function Kn(e31, t4, n3) {
    e31 >>>= 0, n3 >>>= 0;
    var r3 = [
      Int8Array,
      Uint8Array,
      Int16Array,
      Uint16Array,
      Int32Array,
      Uint32Array,
      Float32Array,
      Float64Array,
      BigInt64Array,
      BigUint64Array
    ][t4];
    function i3(e32) {
      var t5 = k2[e32 >>> 2 >>> 0], n4 = k2[e32 + 4 >>> 2 >>> 0];
      return new r3(b2.buffer, n4, t5);
    }
    n3 = G2(n3), jt2(e31, {
      name: n3,
      fromWireType: i3,
      readValueFromPointer: i3
    }, { ignoreDuplicateRegistrations: true });
  }
  function qn(e31, t4) {
    e31 >>>= 0, t4 >>>= 0, t4 = G2(t4);
    var n3 = true;
    jt2(e31, {
      name: t4,
      fromWireType(e32) {
        var t5 = k2[e32 >>> 2 >>> 0], r3 = e32 + 4, i3;
        if (n3) i3 = $e2(r3, t5, true);
        else {
          i3 = "";
          for (var a3 = 0; a3 < t5; ++a3) i3 += String.fromCharCode(F2[r3 + a3 >>> 0]);
        }
        return Q(e32), i3;
      },
      toWireType(e32, t5) {
        t5 instanceof ArrayBuffer && (t5 = new Uint8Array(t5));
        var r3, i3 = typeof t5 == "string";
        i3 || ArrayBuffer.isView(t5) && t5.BYTES_PER_ELEMENT == 1 || q2("Cannot pass non-string to std::string"), r3 = n3 && i3 ? N2(t5) : t5.length;
        var a3 = bi(4 + r3 + 1), o3 = a3 + 4;
        if (k2[a3 >>> 2 >>> 0] = r3, i3) {
          if (n3) st2(t5, o3, r3 + 1);
          else for (var s3 = 0; s3 < r3; ++s3) {
            var c3 = t5.charCodeAt(s3);
            c3 > 255 && (Q(a3), q2("String has UTF-16 code units that do not fit in 8 bits")), F2[o3 + s3 >>> 0] = c3;
          }
        } else F2.set(t5, o3 >>> 0);
        return e32 !== null && e32.push(Q, a3), a3;
      },
      readValueFromPointer: Ct2,
      destructorFunction(e32) {
        Q(e32);
      }
    });
  }
  var Jn = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Yn = (e31, t4, n3) => {
    var r3 = e31 >>> 1, i3 = ke2(Y2, r3, t4 / 2, n3);
    if (i3 - r3 > 16 && Jn) return Jn.decode(Y2.subarray(r3 >>> 0, i3 >>> 0));
    for (var a3 = "", o3 = r3; o3 < i3; ++o3) {
      var s3 = Y2[o3 >>> 0];
      a3 += String.fromCharCode(s3);
    }
    return a3;
  }, Xn = (e31, t4, n3 = 2147483647) => {
    if (n3 < 2) return 0;
    n3 -= 2;
    for (var r3 = t4, i3 = n3 < e31.length * 2 ? n3 / 2 : e31.length, a3 = 0; a3 < i3; ++a3) {
      var o3 = e31.charCodeAt(a3);
      at2[t4 >>> 1 >>> 0] = o3, t4 += 2;
    }
    return at2[t4 >>> 1 >>> 0] = 0, t4 - r3;
  }, Zn = (e31) => e31.length * 2, Qn = (e31, t4, n3) => {
    for (var r3 = "", i3 = e31 >>> 2, a3 = 0; !(a3 >= t4 / 4); a3++) {
      var o3 = k2[i3 + a3 >>> 0];
      if (!o3 && !n3) break;
      r3 += String.fromCodePoint(o3);
    }
    return r3;
  }, $n = (e31, t4, n3 = 2147483647) => {
    if (t4 >>>= 0, n3 < 4) return 0;
    for (var r3 = t4, i3 = r3 + n3 - 4, a3 = 0; a3 < e31.length; ++a3) {
      var o3 = e31.codePointAt(a3);
      if (o3 > 65535 && a3++, z2[t4 >>> 2 >>> 0] = o3, t4 += 4, t4 + 4 > i3) break;
    }
    return z2[t4 >>> 2 >>> 0] = 0, t4 - r3;
  }, er = (e31) => {
    for (var t4 = 0, n3 = 0; n3 < e31.length; ++n3) e31.codePointAt(n3) > 65535 && n3++, t4 += 4;
    return t4;
  };
  function tr(e31, t4, n3) {
    e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, n3 = G2(n3);
    var r3, i3, a3;
    t4 === 2 ? (r3 = Yn, i3 = Xn, a3 = Zn) : (r3 = Qn, i3 = $n, a3 = er), jt2(e31, {
      name: n3,
      fromWireType: (e32) => {
        var n4 = k2[e32 >>> 2 >>> 0], i4 = r3(e32 + 4, n4 * t4, true);
        return Q(e32), i4;
      },
      toWireType: (e32, r4) => {
        typeof r4 != "string" && q2(`Cannot pass non-string to C++ string type ${n3}`);
        var o3 = a3(r4), s3 = bi(4 + o3 + t4);
        return k2[s3 >>> 2 >>> 0] = o3 / t4, i3(r4, s3 + 4, o3 + t4), e32 !== null && e32.push(Q, s3), s3;
      },
      readValueFromPointer: Ct2,
      destructorFunction(e32) {
        Q(e32);
      }
    });
  }
  function nr(e31, t4, n3, r3, i3, a3) {
    e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, r3 >>>= 0, i3 >>>= 0, a3 >>>= 0, xt2[e31] = {
      name: G2(t4),
      rawConstructor: X(n3, r3),
      rawDestructor: X(i3, a3),
      fields: []
    };
  }
  function rr(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
    e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, r3 >>>= 0, i3 >>>= 0, a3 >>>= 0, o3 >>>= 0, s3 >>>= 0, c3 >>>= 0, l3 >>>= 0, xt2[e31].fields.push({
      fieldName: G2(t4),
      getterReturnType: n3,
      getter: X(r3, i3),
      getterContext: a3,
      setterArgumentType: o3,
      setter: X(s3, c3),
      setterContext: l3
    });
  }
  var ir = function(e31, t4) {
    e31 >>>= 0, t4 >>>= 0, t4 = G2(t4), jt2(e31, {
      isVoid: true,
      name: t4,
      fromWireType: () => void 0,
      toWireType: (e32, t5) => void 0
    });
  }, ar = () => {
  };
  function or(e31) {
    return e31 >>>= 0, e31 ? -52 : 0;
  }
  var sr = () => {
    throw new ee2();
  }, cr = [], lr = (e31) => {
    var t4 = cr.length;
    return cr.push(e31), t4;
  }, ur = (e31, t4) => {
    for (var n3 = Array(e31), r3 = 0; r3 < e31; ++r3) n3[r3] = Mn(k2[t4 + r3 * 4 >>> 2 >>> 0], `parameter ${r3}`);
    return n3;
  }, dr = (e31, t4, n3) => {
    var r3 = [], i3 = e31(r3, n3);
    return r3.length && (k2[t4 >>> 2 >>> 0] = Z.toHandle(r3)), i3;
  }, fr = {}, pr = (e31) => {
    var t4 = fr[e31];
    return t4 === void 0 ? G2(e31) : t4;
  }, mr = function(e31, t4, n3) {
    t4 >>>= 0;
    var r3 = 8, [i3, ...a3] = ur(e31, t4), o3 = i3.toWireType.bind(i3), s3 = a3.map((e32) => e32.readValueFromPointer.bind(e32));
    e31--;
    var c3 = Array(e31);
    return lr(Jt2(`methodCaller<(${a3.map((e32) => e32.name)}) => ${i3.name}>`, (t5, i4, a4, l3) => {
      for (var u3 = 0, d3 = 0; d3 < e31; ++d3) c3[d3] = s3[d3](l3 + u3), u3 += r3;
      var f3;
      switch (n3) {
        case 0:
          f3 = Z.toValue(t5).apply(null, c3);
          break;
        case 2:
          f3 = Reflect.construct(Z.toValue(t5), c3);
          break;
        case 3:
          f3 = c3[0];
          break;
        case 1:
          f3 = Z.toValue(t5)[pr(i4)](...c3);
      }
      return dr(o3, a4, f3);
    }));
  };
  function hr(e31) {
    e31 >>>= 0, e31 > 9 && (wn[e31 + 1] += 1);
  }
  function gr(e31, t4, n3, r3, i3) {
    return e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, r3 >>>= 0, i3 >>>= 0, cr[e31](t4, n3, r3, i3);
  }
  function _r() {
    return Z.toHandle([]);
  }
  function vr(e31) {
    return e31 >>>= 0, Z.toHandle(pr(e31));
  }
  function yr() {
    return Z.toHandle({});
  }
  function br(e31) {
    e31 >>>= 0, St2(Z.toValue(e31)), En(e31);
  }
  function xr(e31, t4, n3) {
    e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, e31 = Z.toValue(e31), t4 = Z.toValue(t4), n3 = Z.toValue(n3), e31[t4] = n3;
  }
  function Sr(e31, t4) {
    e31 = C2(e31), t4 >>>= 0;
    var n3 = /* @__PURE__ */ new Date(e31 * 1e3);
    if (isNaN(n3.getTime())) return 1;
    z2[t4 >>> 2 >>> 0] = n3.getUTCSeconds(), z2[t4 + 4 >>> 2 >>> 0] = n3.getUTCMinutes(), z2[t4 + 8 >>> 2 >>> 0] = n3.getUTCHours(), z2[t4 + 12 >>> 2 >>> 0] = n3.getUTCDate(), z2[t4 + 16 >>> 2 >>> 0] = n3.getUTCMonth(), z2[t4 + 20 >>> 2 >>> 0] = n3.getUTCFullYear() - 1900, z2[t4 + 24 >>> 2 >>> 0] = n3.getUTCDay();
    var r3 = Date.UTC(n3.getUTCFullYear(), 0, 1, 0, 0, 0, 0), i3 = (n3.getTime() - r3) / 864e5 | 0;
    return z2[t4 + 28 >>> 2 >>> 0] = i3, 0;
  }
  var Cr = (e31) => e31 % 4 == 0 && (e31 % 100 != 0 || e31 % 400 == 0), wr = [
    0,
    31,
    60,
    91,
    121,
    152,
    182,
    213,
    244,
    274,
    305,
    335
  ], Tr = [
    0,
    31,
    59,
    90,
    120,
    151,
    181,
    212,
    243,
    273,
    304,
    334
  ], Er = (e31) => (Cr(e31.getFullYear()) ? wr : Tr)[e31.getMonth()] + e31.getDate() - 1;
  function Dr(e31, t4) {
    e31 = C2(e31), t4 >>>= 0;
    var n3 = /* @__PURE__ */ new Date(e31 * 1e3);
    if (isNaN(n3.getTime())) return 1;
    z2[t4 >>> 2 >>> 0] = n3.getSeconds(), z2[t4 + 4 >>> 2 >>> 0] = n3.getMinutes(), z2[t4 + 8 >>> 2 >>> 0] = n3.getHours(), z2[t4 + 12 >>> 2 >>> 0] = n3.getDate(), z2[t4 + 16 >>> 2 >>> 0] = n3.getMonth(), z2[t4 + 20 >>> 2 >>> 0] = n3.getFullYear() - 1900, z2[t4 + 24 >>> 2 >>> 0] = n3.getDay();
    var r3 = Er(n3) | 0;
    z2[t4 + 28 >>> 2 >>> 0] = r3, z2[t4 + 36 >>> 2 >>> 0] = -(n3.getTimezoneOffset() * 60);
    var i3 = new Date(n3.getFullYear(), 0, 1), a3 = new Date(n3.getFullYear(), 6, 1).getTimezoneOffset(), o3 = i3.getTimezoneOffset(), s3 = (a3 != o3 && n3.getTimezoneOffset() == Math.min(o3, a3)) | 0;
    return z2[t4 + 32 >>> 2 >>> 0] = s3, 0;
  }
  var Or = function(e31) {
    e31 >>>= 0;
    var t4 = (() => {
      var t5 = new Date(z2[e31 + 20 >>> 2 >>> 0] + 1900, z2[e31 + 16 >>> 2 >>> 0], z2[e31 + 12 >>> 2 >>> 0], z2[e31 + 8 >>> 2 >>> 0], z2[e31 + 4 >>> 2 >>> 0], z2[e31 >>> 2 >>> 0], 0);
      if (isNaN(t5.getTime())) return -1;
      var n3 = z2[e31 + 32 >>> 2 >>> 0], r3 = t5.getTimezoneOffset(), i3 = new Date(t5.getFullYear(), 0, 1), a3 = new Date(t5.getFullYear(), 6, 1).getTimezoneOffset(), o3 = i3.getTimezoneOffset(), s3 = Math.min(o3, a3);
      if (n3 < 0) n3 = Number(a3 != o3 && s3 == r3);
      else if (n3 > 0 != (s3 == r3)) {
        var c3 = n3 > 0 ? s3 : Math.max(o3, a3);
        if (t5.setTime(t5.getTime() + (c3 - r3) * 6e4), isNaN(t5.getTime())) return -1;
      }
      z2[e31 + 32 >>> 2 >>> 0] = n3, z2[e31 + 24 >>> 2 >>> 0] = t5.getDay();
      var l3 = Er(t5) | 0;
      return z2[e31 + 28 >>> 2 >>> 0] = l3, z2[e31 >>> 2 >>> 0] = t5.getSeconds(), z2[e31 + 4 >>> 2 >>> 0] = t5.getMinutes(), z2[e31 + 8 >>> 2 >>> 0] = t5.getHours(), z2[e31 + 12 >>> 2 >>> 0] = t5.getDate(), z2[e31 + 16 >>> 2 >>> 0] = t5.getMonth(), z2[e31 + 20 >>> 2 >>> 0] = t5.getYear(), t5.getTime() / 1e3;
    })();
    return BigInt(t4);
  };
  function kr(e31, t4, n3, r3, i3, a3, o3) {
    e31 >>>= 0, i3 = C2(i3), a3 >>>= 0, o3 >>>= 0;
    try {
      var s3 = V2.getStreamFromFD(r3), c3 = R2.mmap(s3, e31, i3, t4, n3), l3 = c3.ptr;
      return z2[a3 >>> 2 >>> 0] = c3.allocated, k2[o3 >>> 2 >>> 0] = l3, 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  function Ar(e31, t4, n3, r3, i3, a3) {
    e31 >>>= 0, t4 >>>= 0, a3 = C2(a3);
    try {
      var o3 = V2.getStreamFromFD(i3);
      n3 & 2 && V2.doMsync(e31, o3, t4, r3, a3);
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return -e32.errno;
    }
  }
  var jr = function(e31, t4, n3, r3) {
    e31 >>>= 0, t4 >>>= 0, n3 >>>= 0, r3 >>>= 0;
    var i3 = (/* @__PURE__ */ new Date()).getFullYear(), a3 = new Date(i3, 0, 1), o3 = new Date(i3, 6, 1), s3 = a3.getTimezoneOffset(), c3 = o3.getTimezoneOffset(), l3 = Math.max(s3, c3);
    k2[e31 >>> 2 >>> 0] = l3 * 60, z2[t4 >>> 2 >>> 0] = Number(s3 != c3);
    var u3 = (e32) => {
      var t5 = e32 >= 0 ? "-" : "+", n4 = Math.abs(e32);
      return `UTC${t5}${String(Math.floor(n4 / 60)).padStart(2, "0")}${String(n4 % 60).padStart(2, "0")}`;
    }, d3 = u3(s3), f3 = u3(c3);
    c3 < s3 ? (st2(d3, n3, 17), st2(f3, r3, 17)) : (st2(d3, r3, 17), st2(f3, n3, 17));
  }, Mr = () => performance.now(), Nr = () => Date.now(), Pr = 1, Fr = (e31) => e31 >= 0 && e31 <= 3;
  function Ir(e31, t4, n3) {
    if (t4 = C2(t4), n3 >>>= 0, !Fr(e31)) return 28;
    var r3;
    if (e31 === 0) r3 = Nr();
    else if (Pr) r3 = Mr();
    else return 52;
    var i3 = Math.round(r3 * 1e3 * 1e3);
    return B2[n3 >>> 3 >>> 0] = BigInt(i3), 0;
  }
  var Lr = () => 4294901760;
  function Rr() {
    return Lr();
  }
  var zr = (e31) => {
    var t4 = (e31 - ki.buffer.byteLength + 65535) / 65536 | 0;
    try {
      return ki.grow(t4), ne2(), 1;
    } catch {
    }
  };
  function Br(e31) {
    e31 >>>= 0;
    var t4 = F2.length, n3 = Lr();
    if (e31 > n3) return false;
    for (var r3 = 1; r3 <= 4; r3 *= 2) {
      var i3 = t4 * (1 + 0.2 / r3);
      if (i3 = Math.min(i3, e31 + 100663296), zr(Math.min(n3, Ie2(Math.max(e31, i3), 65536)))) return true;
    }
    return false;
  }
  var Vr = {}, Hr = () => i2, Ur = () => {
    if (!Ur.strings) {
      var e31 = {
        USER: "web_user",
        LOGNAME: "web_user",
        PATH: "/",
        PWD: "/",
        HOME: "/home/web_user",
        LANG: (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8",
        _: Hr()
      };
      for (var t4 in Vr) Vr[t4] === void 0 ? delete e31[t4] : e31[t4] = Vr[t4];
      var n3 = [];
      for (var t4 in e31) n3.push(`${t4}=${e31[t4]}`);
      Ur.strings = n3;
    }
    return Ur.strings;
  };
  function Wr(e31, t4) {
    e31 >>>= 0, t4 >>>= 0;
    var n3 = 0, r3 = 0;
    for (var i3 of Ur()) {
      var a3 = t4 + n3;
      k2[e31 + r3 >>> 2 >>> 0] = a3, n3 += st2(i3, a3, Infinity) + 1, r3 += 4;
    }
    return 0;
  }
  function Gr(e31, t4) {
    e31 >>>= 0, t4 >>>= 0;
    var n3 = Ur();
    k2[e31 >>> 2 >>> 0] = n3.length;
    var r3 = 0;
    for (var i3 of n3) r3 += N2(i3) + 1;
    return k2[t4 >>> 2 >>> 0] = r3, 0;
  }
  var Kr = () => true, qr = (e31) => {
    Kr() || (m2 = true), a2(e31, new de2(e31));
  }, Jr = (e31, t4) => {
    qr(e31);
  };
  function Yr(e31) {
    try {
      var t4 = V2.getStreamFromFD(e31);
      return R2.close(t4), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  function Xr(e31, t4) {
    t4 >>>= 0;
    try {
      var n3 = 0, r3 = 0, i3 = 0, a3 = V2.getStreamFromFD(e31), o3 = a3.tty ? 2 : R2.isDir(a3.mode) ? 3 : R2.isLink(a3.mode) ? 7 : 4;
      return b2[t4 >>> 0] = o3, at2[t4 + 2 >>> 1 >>> 0] = i3, B2[t4 + 8 >>> 3 >>> 0] = BigInt(n3), B2[t4 + 16 >>> 3 >>> 0] = BigInt(r3), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  var Zr = (e31, t4, n3, r3) => {
    for (var i3 = 0, a3 = 0; a3 < n3; a3++) {
      var o3 = k2[t4 >>> 2 >>> 0], s3 = k2[t4 + 4 >>> 2 >>> 0];
      t4 += 8;
      try {
        var c3 = R2.read(e31, b2, o3, s3, r3);
      } catch (e32) {
        if (i3 > 0 && e32 instanceof R2.ErrnoError && (e32.errno == 6 || e32.errno == 6)) break;
        throw e32;
      }
      if (c3 < 0) return -1;
      if (i3 += c3, c3 < s3) break;
      r3 !== void 0 && (r3 += c3);
    }
    return i3;
  };
  function Qr(e31, t4, n3, r3, i3) {
    t4 >>>= 0, n3 >>>= 0, r3 = C2(r3), i3 >>>= 0;
    try {
      if (isNaN(r3)) return 22;
      var a3 = Zr(V2.getStreamFromFD(e31), t4, n3, r3);
      return k2[i3 >>> 2 >>> 0] = a3, 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  function $r(e31, t4, n3, r3) {
    t4 >>>= 0, n3 >>>= 0, r3 >>>= 0;
    try {
      var i3 = Zr(V2.getStreamFromFD(e31), t4, n3);
      return k2[r3 >>> 2 >>> 0] = i3, 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  function ei(e31, t4, n3, r3) {
    t4 = C2(t4), r3 >>>= 0;
    try {
      if (isNaN(t4)) return 22;
      var i3 = V2.getStreamFromFD(e31);
      return R2.llseek(i3, t4, n3), B2[r3 >>> 3 >>> 0] = BigInt(i3.position), i3.getdents && !t4 && n3 === 0 && (i3.getdents = null), 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  function ti(e31) {
    try {
      var t4 = V2.getStreamFromFD(e31);
      return t4.stream_ops?.fsync?.(t4);
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  var ni = (e31, t4, n3, r3) => {
    if (n3 == 1) return R2.write(e31, b2, k2[t4 >>> 2 >>> 0], k2[t4 + 4 >>> 2 >>> 0], r3);
    for (var i3 = 0, a3 = 0, o3 = t4; a3 < n3; a3++, o3 += 8) i3 += k2[o3 + 4 >>> 2 >>> 0];
    for (var s3 = new Uint8Array(i3), c3 = 0, a3 = 0; a3 < n3; a3++, t4 += 8) {
      var l3 = k2[t4 >>> 2 >>> 0], u3 = k2[t4 + 4 >>> 2 >>> 0];
      s3.set(F2.subarray(l3 >>> 0, l3 + u3 >>> 0), c3), c3 += u3;
    }
    return R2.write(e31, s3, 0, i3, r3);
  };
  function ri(e31, t4, n3, r3) {
    t4 >>>= 0, n3 >>>= 0, r3 >>>= 0;
    try {
      var i3 = ni(V2.getStreamFromFD(e31), t4, n3);
      return k2[r3 >>> 2 >>> 0] = i3, 0;
    } catch (e32) {
      if (R2 === void 0 || e32.name !== "ErrnoError") throw e32;
      return e32.errno;
    }
  }
  function ii(e31) {
    return e31 >>>= 0, e31;
  }
  function ai(e31, t4) {
    return e31 >>>= 0, t4 >>>= 0, De2(F2.subarray(e31 >>> 0, e31 + t4 >>> 0));
  }
  var oi = (e31, t4) => {
    if (si) for (var n3 = e31; n3 < e31 + t4; n3++) {
      var r3 = T2(n3);
      r3 && si.set(r3, n3);
    }
  }, si, ci = (e31) => (si || (si = /* @__PURE__ */ new WeakMap(), oi(0, Ai.length)), si.get(e31) || 0), li = [], ui = () => li.length ? li.pop() : Ai.grow(1), di = (e31, t4) => {
    Ai.set(e31, t4), w2[e31] = Ai.get(e31);
  }, fi = (e31) => {
    let t4 = e31.length;
    return [
      t4 % 128 | 128,
      t4 >> 7,
      ...e31
    ];
  }, pi = {
    i: 127,
    p: 127,
    j: 126,
    f: 125,
    d: 124,
    e: 111
  }, mi = (e31) => fi(Array.from(e31, (e32) => pi[e32])), hi = (e31, t4) => {
    var n3 = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, ...fi([
      1,
      96,
      ...mi(t4.slice(1)),
      ...mi(t4[0] === "v" ? "" : t4[0])
    ]), 2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0), r3 = new WebAssembly.Module(n3);
    return new WebAssembly.Instance(r3, { e: { f: e31 } }).exports.f;
  }, gi = (e31, t4) => {
    var n3 = ci(e31);
    if (n3) return n3;
    var r3 = ui();
    try {
      di(r3, e31);
    } catch (n4) {
      if (!(n4 instanceof TypeError)) throw n4;
      di(r3, hi(e31, t4));
    }
    return si.set(e31, r3), r3;
  };
  function _i(e31, t4 = "i8") {
    switch (t4.endsWith("*") && (t4 = "*"), t4) {
      case "i1":
        return b2[e31 >>> 0];
      case "i8":
        return b2[e31 >>> 0];
      case "i16":
        return at2[e31 >>> 1 >>> 0];
      case "i32":
        return z2[e31 >>> 2 >>> 0];
      case "i64":
        return B2[e31 >>> 3 >>> 0];
      case "float":
        return Pn[e31 >>> 2 >>> 0];
      case "double":
        return Fn[e31 >>> 3 >>> 0];
      case "*":
        return k2[e31 >>> 2 >>> 0];
      default:
        v2(`invalid type for getValue: ${t4}`);
    }
  }
  function vi(e31, t4, n3 = "i8") {
    switch (n3.endsWith("*") && (n3 = "*"), n3) {
      case "i1":
        b2[e31 >>> 0] = t4;
        break;
      case "i8":
        b2[e31 >>> 0] = t4;
        break;
      case "i16":
        at2[e31 >>> 1 >>> 0] = t4;
        break;
      case "i32":
        z2[e31 >>> 2 >>> 0] = t4;
        break;
      case "i64":
        B2[e31 >>> 3 >>> 0] = BigInt(t4);
        break;
      case "float":
        Pn[e31 >>> 2 >>> 0] = t4;
        break;
      case "double":
        Fn[e31 >>> 3 >>> 0] = t4;
        break;
      case "*":
        k2[e31 >>> 2 >>> 0] = t4;
        break;
      default:
        v2(`invalid type for setValue: ${n3}`);
    }
  }
  R2.createPreloadedFile = Qe2, R2.preloadFile = Ze2, R2.staticInit(), Kt2(), mn(), t3.wasmBinary && (p2 = t3.wasmBinary), t3.addFunction = gi, t3.setValue = vi, t3.getValue = _i, t3.UTF8ToString = $e2, t3.stringToUTF8 = st2, t3.lengthBytesUTF8 = N2, t3.FS = R2;
  var yi, bi, Q, xi, $, Si, Ci, wi, Ti, Ei, Di, Oi, ki, Ai;
  function ji(e31) {
    yi = e31.rb, t3._MagickColor_Create = e31.sb, t3._MagickColor_Dispose = e31.tb, t3._MagickColor_Count_Get = e31.ub, t3._MagickColor_Red_Get = e31.vb, t3._MagickColor_Red_Set = e31.wb, t3._MagickColor_Green_Get = e31.xb, t3._MagickColor_Green_Set = e31.yb, t3._MagickColor_Blue_Get = e31.zb, t3._MagickColor_Blue_Set = e31.Ab, t3._MagickColor_Alpha_Get = e31.Bb, t3._MagickColor_Alpha_Set = e31.Cb, t3._MagickColor_Black_Get = e31.Db, t3._MagickColor_Black_Set = e31.Eb, t3._MagickColor_IsCMYK_Get = e31.Fb, t3._MagickColor_IsCMYK_Set = e31.Gb, t3._MagickColor_Clone = e31.Hb, t3._MagickColor_FuzzyEquals = e31.Ib, t3._MagickColor_Initialize = e31.Jb, t3._MagickColorCollection_Create = e31.Lb, t3._MagickColorCollection_Dispose = e31.Mb, t3._MagickColorCollection_Get = e31.Nb, t3._MagickColorCollection_Set = e31.Ob, t3._DrawingWand_Create = e31.Pb, t3._DrawingWand_Dispose = e31.Qb, t3._DrawingWand_Affine = e31.Rb, t3._DrawingWand_Alpha = e31.Sb, t3._DrawingWand_Arc = e31.Tb, t3._DrawingWand_Bezier = e31.Ub, t3._DrawingWand_BorderColor = e31.Vb, t3._DrawingWand_Circle = e31.Wb, t3._DrawingWand_ClipPath = e31.Xb, t3._DrawingWand_ClipRule = e31.Yb, t3._DrawingWand_ClipUnits = e31.Zb, t3._DrawingWand_Color = e31._b, t3._DrawingWand_Composite = e31.$b, t3._DrawingWand_Density = e31.ac, t3._DrawingWand_Ellipse = e31.bc, t3._DrawingWand_FillColor = e31.cc, t3._DrawingWand_FillOpacity = e31.dc, t3._DrawingWand_FillPatternUrl = e31.ec, t3._DrawingWand_FillRule = e31.fc, t3._DrawingWand_Font = e31.gc, t3._DrawingWand_FontFamily = e31.hc, t3._DrawingWand_FontPointSize = e31.ic, t3._DrawingWand_FontTypeMetrics = e31.jc, t3._TypeMetric_Create = e31.kc, t3._DrawingWand_Gravity = e31.lc, t3._DrawingWand_Line = e31.mc, t3._DrawingWand_PathArcAbs = e31.nc, t3._DrawingWand_PathArcRel = e31.oc, t3._DrawingWand_PathClose = e31.pc, t3._DrawingWand_PathCurveToAbs = e31.qc, t3._DrawingWand_PathCurveToRel = e31.rc, t3._DrawingWand_PathFinish = e31.sc, t3._DrawingWand_PathLineToAbs = e31.tc, t3._DrawingWand_PathLineToHorizontalAbs = e31.uc, t3._DrawingWand_PathLineToHorizontalRel = e31.vc, t3._DrawingWand_PathLineToRel = e31.wc, t3._DrawingWand_PathLineToVerticalAbs = e31.xc, t3._DrawingWand_PathLineToVerticalRel = e31.yc, t3._DrawingWand_PathMoveToAbs = e31.zc, t3._DrawingWand_PathMoveToRel = e31.Ac, t3._DrawingWand_PathQuadraticCurveToAbs = e31.Bc, t3._DrawingWand_PathQuadraticCurveToRel = e31.Cc, t3._DrawingWand_PathSmoothCurveToAbs = e31.Dc, t3._DrawingWand_PathSmoothCurveToRel = e31.Ec, t3._DrawingWand_PathSmoothQuadraticCurveToAbs = e31.Fc, t3._DrawingWand_PathSmoothQuadraticCurveToRel = e31.Gc, t3._DrawingWand_PathStart = e31.Hc, t3._DrawingWand_Point = e31.Ic, t3._DrawingWand_Polygon = e31.Jc, t3._DrawingWand_Polyline = e31.Kc, t3._DrawingWand_PopClipPath = e31.Lc, t3._DrawingWand_PopGraphicContext = e31.Mc, t3._DrawingWand_PopPattern = e31.Nc, t3._DrawingWand_PushClipPath = e31.Oc, t3._DrawingWand_PushGraphicContext = e31.Pc, t3._DrawingWand_PushPattern = e31.Qc, t3._DrawingWand_Rectangle = e31.Rc, t3._DrawingWand_Render = e31.Sc, t3._DrawingWand_Rotation = e31.Tc, t3._DrawingWand_RoundRectangle = e31.Uc, t3._DrawingWand_Scaling = e31.Vc, t3._DrawingWand_SkewX = e31.Wc, t3._DrawingWand_SkewY = e31.Xc, t3._DrawingWand_StrokeAntialias = e31.Yc, t3._DrawingWand_StrokeColor = e31.Zc, t3._DrawingWand_StrokeDashArray = e31._c, t3._DrawingWand_StrokeDashOffset = e31.$c, t3._DrawingWand_StrokeLineCap = e31.ad, t3._DrawingWand_StrokeLineJoin = e31.bd, t3._DrawingWand_StrokeMiterLimit = e31.cd, t3._DrawingWand_StrokeOpacity = e31.dd, t3._DrawingWand_StrokePatternUrl = e31.ed, t3._DrawingWand_StrokeWidth = e31.fd, t3._DrawingWand_Text = e31.gd, t3._DrawingWand_TextAlignment = e31.hd, t3._DrawingWand_TextAntialias = e31.id, t3._DrawingWand_TextDecoration = e31.jd, t3._DrawingWand_TextDirection = e31.kd, t3._DrawingWand_TextEncoding = e31.ld, t3._DrawingWand_TextInterlineSpacing = e31.md, t3._DrawingWand_TextInterwordSpacing = e31.nd, t3._DrawingWand_TextKerning = e31.od, t3._DrawingWand_TextUnderColor = e31.pd, t3._DrawingWand_Translation = e31.qd, t3._DrawingWand_Viewbox = e31.rd, t3._MagickExceptionHelper_Description = e31.sd, t3._MagickExceptionHelper_Dispose = e31.td, t3._MagickExceptionHelper_Related = e31.ud, t3._MagickExceptionHelper_RelatedCount = e31.vd, t3._MagickExceptionHelper_Message = e31.wd, t3._MagickExceptionHelper_Severity = e31.xd, t3._PdfInfo_PageCount = e31.yd, t3._Environment_Initialize = e31.zd, t3._Environment_GetEnv = e31.Ad, t3._Environment_SetEnv = e31.Bd, t3._MagickMemory_Relinquish = e31.Cd, t3._Magick_Delegates_Get = e31.Dd, t3._Magick_Features_Get = e31.Ed, t3._Magick_ImageMagickVersion_Get = e31.Fd, t3._Magick_GetFonts = e31.Gd, t3._Magick_GetFontFamily = e31.Hd, t3._Magick_GetFontName = e31.Id, t3._Magick_GetWindowsResource = e31.Jd, t3._Magick_DisposeFonts = e31.Kd, t3._Magick_ResetRandomSeed = e31.Ld, t3._Magick_SetDefaultFontFile = e31.Md, t3._Magick_SetRandomSeed = e31.Nd, t3._Magick_SetLogDelegate = e31.Od, t3._Magick_SetLogEvents = e31.Pd, t3._MagickFormatInfo_CreateList = e31.Qd, t3._MagickFormatInfo_DisposeList = e31.Rd, t3._MagickFormatInfo_CanReadMultithreaded_Get = e31.Sd, t3._MagickFormatInfo_CanWriteMultithreaded_Get = e31.Td, t3._MagickFormatInfo_Description_Get = e31.Ud, t3._MagickFormatInfo_Format_Get = e31.Vd, t3._MagickFormatInfo_MimeType_Get = e31.Wd, t3._MagickFormatInfo_Module_Get = e31.Xd, t3._MagickFormatInfo_SupportsMultipleFrames_Get = e31.Yd, t3._MagickFormatInfo_SupportsReading_Get = e31.Zd, t3._MagickFormatInfo_SupportsWriting_Get = e31._d, t3._MagickFormatInfo_Version_Get = e31.$d, t3._MagickFormatInfo_GetInfo = e31.ae, t3._MagickFormatInfo_GetInfoByName = e31.be, t3._MagickFormatInfo_GetInfoWithBlob = e31.ce, t3._MagickFormatInfo_Unregister = e31.de, t3._MagickImage_Create = e31.ee, t3._MagickImage_Dispose = e31.fe, t3._MagickImage_AnimationDelay_Get = e31.ge, t3._MagickImage_AnimationDelay_Set = e31.he, t3._MagickImage_AnimationIterations_Get = e31.ie, t3._MagickImage_AnimationIterations_Set = e31.je, t3._MagickImage_AnimationTicksPerSecond_Get = e31.ke, t3._MagickImage_AnimationTicksPerSecond_Set = e31.le, t3._MagickImage_BackgroundColor_Get = e31.me, t3._MagickImage_BackgroundColor_Set = e31.ne, t3._MagickImage_BaseHeight_Get = e31.oe, t3._MagickImage_BaseWidth_Get = e31.pe, t3._MagickImage_BlackPointCompensation_Get = e31.qe, t3._MagickImage_BlackPointCompensation_Set = e31.re, t3._MagickImage_BorderColor_Get = e31.se, t3._MagickImage_BorderColor_Set = e31.te, t3._MagickImage_BoundingBox_Get = e31.ue, t3._MagickRectangle_Create = e31.ve, t3._MagickImage_ChannelCount_Get = e31.we, t3._MagickImage_ChromaBlue_Get = e31.xe, t3._PrimaryInfo_Create = e31.ye, t3._MagickImage_ChromaBlue_Set = e31.ze, t3._MagickImage_ChromaGreen_Get = e31.Ae, t3._MagickImage_ChromaGreen_Set = e31.Be, t3._MagickImage_ChromaRed_Get = e31.Ce, t3._MagickImage_ChromaRed_Set = e31.De, t3._MagickImage_ChromaWhite_Get = e31.Ee, t3._MagickImage_ChromaWhite_Set = e31.Fe, t3._MagickImage_ClassType_Get = e31.Ge, t3._MagickImage_ClassType_Set = e31.He, t3._QuantizeSettings_Create = e31.Ie, t3._QuantizeSettings_Dispose = e31.Je, t3._MagickImage_ColorFuzz_Get = e31.Ke, t3._MagickImage_ColorFuzz_Set = e31.Le, t3._MagickImage_ColormapSize_Get = e31.Me, t3._MagickImage_ColormapSize_Set = e31.Ne, t3._MagickImage_ColorSpace_Get = e31.Oe, t3._MagickImage_ColorSpace_Set = e31.Pe, t3._MagickImage_ColorType_Get = e31.Qe, t3._MagickImage_ColorType_Set = e31.Re, t3._MagickImage_Compose_Get = e31.Se, t3._MagickImage_Compose_Set = e31.Te, t3._MagickImage_Compression_Get = e31.Ue, t3._MagickImage_Compression_Set = e31.Ve, t3._MagickImage_Depth_Get = e31.We, t3._MagickImage_Depth_Set = e31.Xe, t3._MagickImage_EncodingGeometry_Get = e31.Ye, t3._MagickImage_Endian_Get = e31.Ze, t3._MagickImage_Endian_Set = e31._e, t3._MagickImage_FileName_Get = e31.$e, t3._MagickImage_FileName_Set = e31.af, t3._MagickImage_FilterType_Get = e31.bf, t3._MagickImage_FilterType_Set = e31.cf, t3._MagickImage_Format_Get = e31.df, t3._MagickImage_Format_Set = e31.ef, t3._MagickImage_Gamma_Get = e31.ff, t3._MagickImage_GifDisposeMethod_Get = e31.gf, t3._MagickImage_GifDisposeMethod_Set = e31.hf, t3._MagickImage_HasAlpha_Get = e31.jf, t3._MagickImage_HasAlpha_Set = e31.kf, t3._MagickImage_Height_Get = e31.lf, t3._MagickImage_Interlace_Get = e31.mf, t3._MagickImage_Interlace_Set = e31.nf, t3._MagickImage_Interpolate_Get = e31.of, t3._MagickImage_Interpolate_Set = e31.pf, t3._MagickImage_IsOpaque_Get = e31.qf, t3._MagickImage_MatteColor_Get = e31.rf, t3._MagickImage_MatteColor_Set = e31.sf, t3._MagickImage_MeanErrorPerPixel_Get = e31.tf, t3._MagickImage_MetaChannelCount_Get = e31.uf, t3._MagickImage_MetaChannelCount_Set = e31.vf, t3._MagickImage_NormalizedMaximumError_Get = e31.wf, t3._MagickImage_NormalizedMeanError_Get = e31.xf, t3._MagickImage_Orientation_Get = e31.yf, t3._MagickImage_Orientation_Set = e31.zf, t3._MagickImage_Page_Get = e31.Af, t3._MagickImage_Page_Set = e31.Bf, t3._MagickImage_Quality_Get = e31.Cf, t3._MagickImage_Quality_Set = e31.Df, t3._MagickImage_RenderingIntent_Get = e31.Ef, t3._MagickImage_RenderingIntent_Set = e31.Ff, t3._MagickImage_ResolutionUnits_Get = e31.Gf, t3._MagickImage_ResolutionUnits_Set = e31.Hf, t3._MagickImage_ResolutionX_Get = e31.If, t3._MagickImage_ResolutionX_Set = e31.Jf, t3._MagickImage_ResolutionY_Get = e31.Kf, t3._MagickImage_ResolutionY_Set = e31.Lf, t3._MagickImage_Signature_Get = e31.Mf, t3._MagickImage_TotalColors_Get = e31.Nf, t3._MagickImage_VirtualPixelMethod_Get = e31.Of, t3._MagickImage_VirtualPixelMethod_Set = e31.Pf, t3._MagickImage_Width_Get = e31.Qf, t3._MagickImage_AdaptiveBlur = e31.Rf, t3._MagickImage_AdaptiveResize = e31.Sf, t3._MagickImage_AdaptiveSharpen = e31.Tf, t3._MagickImage_AdaptiveThreshold = e31.Uf, t3._MagickImage_AddNoise = e31.Vf, t3._MagickImage_AffineTransform = e31.Wf, t3._MagickImage_Annotate = e31.Xf, t3._MagickImage_AutoGamma = e31.Yf, t3._MagickImage_AutoLevel = e31.Zf, t3._MagickImage_AutoOrient = e31._f, t3._MagickImage_AutoThreshold = e31.$f, t3._MagickImage_BilateralBlur = e31.ag, t3._MagickImage_BlackThreshold = e31.bg, t3._MagickImage_BlueShift = e31.cg, t3._MagickImage_Blur = e31.dg, t3._MagickImage_Border = e31.eg, t3._MagickImage_BrightnessContrast = e31.fg, t3._MagickImage_CannyEdge = e31.gg, t3._MagickImage_ChannelOffset = e31.hg, t3._MagickImage_Charcoal = e31.ig, t3._MagickImage_Chop = e31.jg, t3._MagickImage_Clahe = e31.kg, t3._MagickImage_Clamp = e31.lg, t3._MagickImage_ClipPath = e31.mg, t3._MagickImage_Clone = e31.ng, t3._MagickImage_CloneArea = e31.og, t3._MagickImage_Clut = e31.pg, t3._MagickImage_ColorDecisionList = e31.qg, t3._MagickImage_Colorize = e31.rg, t3._MagickImage_ColorMatrix = e31.sg, t3._MagickImage_ColorThreshold = e31.tg, t3._MagickImage_Compare = e31.ug, t3._MagickImage_CompareDistortion = e31.vg, t3._MagickImage_Composite = e31.wg, t3._MagickImage_CompositeGravity = e31.xg, t3._MagickImage_ConnectedComponents = e31.yg, t3._MagickImage_Contrast = e31.zg, t3._MagickImage_ContrastStretch = e31.Ag, t3._MagickImage_ConvexHull = e31.Bg, t3._MagickImage_Convolve = e31.Cg, t3._MagickImage_CopyPixels = e31.Dg, t3._MagickImage_Crop = e31.Eg, t3._MagickImage_CropToTiles = e31.Fg, t3._MagickImage_CycleColormap = e31.Gg, t3._MagickImage_Decipher = e31.Hg, t3._MagickImage_Deskew = e31.Ig, t3._MagickImage_Despeckle = e31.Jg, t3._MagickImage_DetermineBitDepth = e31.Kg, t3._MagickImage_DetermineColorType = e31.Lg, t3._MagickImage_Distort = e31.Mg, t3._MagickImage_Edge = e31.Ng, t3._MagickImage_Emboss = e31.Og, t3._MagickImage_Encipher = e31.Pg, t3._MagickImage_Enhance = e31.Qg, t3._MagickImage_Equalize = e31.Rg, t3._MagickImage_Equals = e31.Sg, t3._MagickImage_EvaluateFunction = e31.Tg, t3._MagickImage_EvaluateGeometry = e31.Ug, t3._MagickImage_EvaluateOperator = e31.Vg, t3._MagickImage_Extent = e31.Wg, t3._MagickImage_Flip = e31.Xg, t3._MagickImage_FloodFill = e31.Yg, t3._MagickImage_Flop = e31.Zg, t3._MagickImage_FontTypeMetrics = e31._g, t3._MagickImage_FormatExpression = e31.$g, t3._MagickImage_Frame = e31.ah, t3._MagickImage_Fx = e31.bh, t3._MagickImage_GammaCorrect = e31.ch, t3._MagickImage_GaussianBlur = e31.dh, t3._MagickImage_GetArtifact = e31.eh, t3._MagickImage_GetAttribute = e31.fh, t3._MagickImage_GetColormapColor = e31.gh, t3._MagickImage_GetNext = e31.hh, t3._MagickImage_GetNextArtifactName = e31.ih, t3._MagickImage_GetNextAttributeName = e31.jh, t3._MagickImage_GetNextProfileName = e31.kh, t3._MagickImage_GetProfile = e31.lh, t3._MagickImage_GetReadMask = e31.mh, t3._MagickImage_GetWriteMask = e31.nh, t3._MagickImage_Grayscale = e31.oh, t3._MagickImage_HaldClut = e31.ph, t3._MagickImage_HasChannel = e31.qh, t3._MagickImage_HasProfile = e31.rh, t3._MagickImage_Histogram = e31.sh, t3._MagickImage_HoughLine = e31.th, t3._MagickImage_Implode = e31.uh, t3._MagickImage_ImportIndexedPixels = e31.vh, t3._MagickImage_ImportPixels = e31.wh, t3._MagickImage_Integral = e31.xh, t3._MagickImage_InterpolativeResize = e31.yh, t3._MagickImage_InverseLevel = e31.zh, t3._MagickImage_Kmeans = e31.Ah, t3._MagickImage_Kuwahara = e31.Bh, t3._MagickImage_Level = e31.Ch, t3._MagickImage_LevelColors = e31.Dh, t3._MagickImage_LinearStretch = e31.Eh, t3._MagickImage_LiquidRescale = e31.Fh, t3._MagickImage_LocalContrast = e31.Gh, t3._MagickImage_Magnify = e31.Hh, t3._MagickImage_MeanShift = e31.Ih, t3._MagickImage_Minify = e31.Jh, t3._MagickImage_MinimumBoundingBox = e31.Kh, t3._MagickImage_Modulate = e31.Lh, t3._MagickImage_Moments = e31.Mh, t3._MagickImage_Morphology = e31.Nh, t3._MagickImage_MotionBlur = e31.Oh, t3._MagickImage_Negate = e31.Ph, t3._MagickImage_Normalize = e31.Qh, t3._MagickImage_OilPaint = e31.Rh, t3._MagickImage_Opaque = e31.Sh, t3._MagickImage_OrderedDither = e31.Th, t3._MagickImage_Perceptible = e31.Uh, t3._MagickImage_PerceptualHash = e31.Vh, t3._MagickImage_Quantize = e31.Wh, t3._MagickImage_Polaroid = e31.Xh, t3._MagickImage_Posterize = e31.Yh, t3._MagickImage_RaiseOrLower = e31.Zh, t3._MagickImage_RandomThreshold = e31._h, t3._MagickImage_RangeThreshold = e31.$h, t3._MagickImage_ReadBlob = e31.ai, t3._MagickImage_ReadFile = e31.bi, t3._MagickImage_ReadPixels = e31.ci, t3._MagickImage_ReadStream = e31.di, t3._MagickImage_RegionMask = e31.ei, t3._MagickImage_Remap = e31.fi, t3._MagickImage_RemoveArtifact = e31.gi, t3._MagickImage_RemoveAttribute = e31.hi, t3._MagickImage_RemoveProfile = e31.ii, t3._MagickImage_ResetArtifactIterator = e31.ji, t3._MagickImage_ResetAttributeIterator = e31.ki, t3._MagickImage_ResetProfileIterator = e31.li, t3._MagickImage_Resample = e31.mi, t3._MagickImage_Resize = e31.ni, t3._MagickImage_Roll = e31.oi, t3._MagickImage_Rotate = e31.pi, t3._MagickImage_RotationalBlur = e31.qi, t3._MagickImage_Sample = e31.ri, t3._MagickImage_Scale = e31.si, t3._MagickImage_Segment = e31.ti, t3._MagickImage_SelectiveBlur = e31.ui, t3._MagickImage_Separate = e31.vi, t3._MagickImage_SepiaTone = e31.wi, t3._MagickImage_SetAlpha = e31.xi, t3._MagickImage_SetArtifact = e31.yi, t3._MagickImage_SetAttribute = e31.zi, t3._MagickImage_SetBitDepth = e31.Ai, t3._MagickImage_SetClientData = e31.Bi, t3._MagickImage_SetColormapColor = e31.Ci, t3._MagickImage_SetColorMetric = e31.Di, t3._MagickImage_SetNext = e31.Ei, t3._MagickImage_SetProfile = e31.Fi, t3._MagickImage_SetProgressDelegate = e31.Gi, t3._MagickImage_SetReadMask = e31.Hi, t3._MagickImage_SetWriteMask = e31.Ii, t3._MagickImage_Shade = e31.Ji, t3._MagickImage_Shadow = e31.Ki, t3._MagickImage_Sharpen = e31.Li, t3._MagickImage_Shave = e31.Mi, t3._MagickImage_Shear = e31.Ni, t3._MagickImage_SigmoidalContrast = e31.Oi, t3._MagickImage_SparseColor = e31.Pi, t3._MagickImage_Spread = e31.Qi, t3._MagickImage_Sketch = e31.Ri, t3._MagickImage_Solarize = e31.Si, t3._MagickImage_SortPixels = e31.Ti, t3._MagickImage_Splice = e31.Ui, t3._MagickImage_Statistic = e31.Vi, t3._MagickImage_Statistics = e31.Wi, t3._MagickImage_Stegano = e31.Xi, t3._MagickImage_Stereo = e31.Yi, t3._MagickImage_Strip = e31.Zi, t3._MagickImage_SubImageSearch = e31._i, t3._MagickImage_Swirl = e31.$i, t3._MagickImage_Texture = e31.aj, t3._MagickImage_Threshold = e31.bj, t3._MagickImage_Thumbnail = e31.cj, t3._MagickImage_Tint = e31.dj, t3._MagickImage_Transparent = e31.ej, t3._MagickImage_TransparentChroma = e31.fj, t3._MagickImage_Transpose = e31.gj, t3._MagickImage_Transverse = e31.hj, t3._MagickImage_Trim = e31.ij, t3._MagickImage_UniqueColors = e31.jj, t3._MagickImage_UnsharpMask = e31.kj, t3._MagickImage_Vignette = e31.lj, t3._MagickImage_Wave = e31.mj, t3._MagickImage_WaveletDenoise = e31.nj, t3._MagickImage_WhiteBalance = e31.oj, t3._MagickImage_WhiteThreshold = e31.pj, t3._MagickImage_WriteBlob = e31.qj, t3._MagickImage_WriteFile = e31.rj, t3._MagickImage_WriteStream = e31.sj, t3._MagickImageCollection_Append = e31.tj, t3._MagickImageCollection_Coalesce = e31.uj, t3._MagickImageCollection_Combine = e31.vj, t3._MagickImageCollection_Complex = e31.wj, t3._MagickImageCollection_Deconstruct = e31.xj, t3._MagickImageCollection_Dispose = e31.yj, t3._MagickImageCollection_Evaluate = e31.zj, t3._MagickImageCollection_Fx = e31.Aj, t3._MagickImageCollection_Merge = e31.Bj, t3._MagickImageCollection_Montage = e31.Cj, t3._MagickImageCollection_Morph = e31.Dj, t3._MagickImageCollection_Optimize = e31.Ej, t3._MagickImageCollection_OptimizePlus = e31.Fj, t3._MagickImageCollection_OptimizeTransparency = e31.Gj, t3._MagickImageCollection_Polynomial = e31.Hj, t3._MagickImageCollection_Quantize = e31.Ij, t3._MagickImageCollection_ReadBlob = e31.Jj, t3._MagickImageCollection_ReadFile = e31.Kj, t3._MagickImageCollection_ReadStream = e31.Lj, t3._MagickImageCollection_Remap = e31.Mj, t3._MagickImageCollection_Smush = e31.Nj, t3._MagickImageCollection_WriteFile = e31.Oj, t3._MagickImageCollection_WriteStream = e31.Pj, t3._DoubleMatrix_Create = e31.Qj, t3._DoubleMatrix_Dispose = e31.Rj, t3._OpenCL_GetDevices = e31.Sj, t3._OpenCL_GetDevice = e31.Tj, t3._OpenCL_GetEnabled = e31.Uj, t3._OpenCL_SetEnabled = e31.Vj, t3._OpenCLDevice_DeviceType_Get = e31.Wj, t3._OpenCLDevice_BenchmarkScore_Get = e31.Xj, t3._OpenCLDevice_IsEnabled_Get = e31.Yj, t3._OpenCLDevice_IsEnabled_Set = e31.Zj, t3._OpenCLDevice_Name_Get = e31._j, t3._OpenCLDevice_Version_Get = e31.$j, t3._OpenCLDevice_GetKernelProfileRecords = e31.ak, t3._OpenCLDevice_GetKernelProfileRecord = e31.bk, t3._OpenCLDevice_SetProfileKernels = e31.ck, t3._OpenCLKernelProfileRecord_Count_Get = e31.dk, t3._OpenCLKernelProfileRecord_Name_Get = e31.ek, t3._OpenCLKernelProfileRecord_MaximumDuration_Get = e31.fk, t3._OpenCLKernelProfileRecord_MinimumDuration_Get = e31.gk, t3._OpenCLKernelProfileRecord_TotalDuration_Get = e31.hk, t3._JpegOptimizer_CompressFile = e31.ik, t3._JpegOptimizer_CompressStream = e31.jk, bi = t3._malloc = e31.kk, Q = t3._free = e31.lk, t3._PixelCollection_Create = e31.mk, t3._PixelCollection_Dispose = e31.nk, t3._PixelCollection_GetArea = e31.ok, t3._PixelCollection_GetReadOnlyArea = e31.pk, t3._PixelCollection_SetArea = e31.qk, t3._PixelCollection_ToByteArray = e31.rk, t3._PixelCollection_ToShortArray = e31.sk, t3._Quantum_Depth_Get = e31.tk, t3._Quantum_Max_Get = e31.uk, t3._ResourceLimits_Area_Get = e31.vk, t3._ResourceLimits_Area_Set = e31.wk, t3._ResourceLimits_Disk_Get = e31.xk, t3._ResourceLimits_Disk_Set = e31.yk, t3._ResourceLimits_Height_Get = e31.zk, t3._ResourceLimits_Height_Set = e31.Ak, t3._ResourceLimits_ListLength_Get = e31.Bk, t3._ResourceLimits_ListLength_Set = e31.Ck, t3._ResourceLimits_MaxMemoryRequest_Get = e31.Dk, t3._ResourceLimits_MaxMemoryRequest_Set = e31.Ek, t3._ResourceLimits_MaxProfileSize_Get = e31.Fk, t3._ResourceLimits_MaxProfileSize_Set = e31.Gk, t3._ResourceLimits_Memory_Get = e31.Hk, t3._ResourceLimits_Memory_Set = e31.Ik, t3._ResourceLimits_Thread_Get = e31.Jk, t3._ResourceLimits_Thread_Set = e31.Kk, t3._ResourceLimits_Throttle_Get = e31.Lk, t3._ResourceLimits_Throttle_Set = e31.Mk, t3._ResourceLimits_Time_Get = e31.Nk, t3._ResourceLimits_Time_Set = e31.Ok, t3._ResourceLimits_Width_Get = e31.Pk, t3._ResourceLimits_Width_Set = e31.Qk, t3._ResourceLimits_LimitMemory = e31.Rk, t3._ResourceLimits_TrimMemory = e31.Sk, t3._DrawingSettings_Create = e31.Tk, t3._DrawingSettings_Dispose = e31.Uk, t3._DrawingSettings_BorderColor_Get = e31.Vk, t3._DrawingSettings_BorderColor_Set = e31.Wk, t3._DrawingSettings_FillColor_Get = e31.Xk, t3._DrawingSettings_FillColor_Set = e31.Yk, t3._DrawingSettings_FillRule_Get = e31.Zk, t3._DrawingSettings_FillRule_Set = e31._k, t3._DrawingSettings_Font_Get = e31.$k, t3._DrawingSettings_Font_Set = e31.al, t3._DrawingSettings_FontFamily_Get = e31.bl, t3._DrawingSettings_FontFamily_Set = e31.cl, t3._DrawingSettings_FontPointsize_Get = e31.dl, t3._DrawingSettings_FontPointsize_Set = e31.el, t3._DrawingSettings_FontStyle_Get = e31.fl, t3._DrawingSettings_FontStyle_Set = e31.gl, t3._DrawingSettings_FontWeight_Get = e31.hl, t3._DrawingSettings_FontWeight_Set = e31.il, t3._DrawingSettings_StrokeAntiAlias_Get = e31.jl, t3._DrawingSettings_StrokeAntiAlias_Set = e31.kl, t3._DrawingSettings_StrokeColor_Get = e31.ll, t3._DrawingSettings_StrokeColor_Set = e31.ml, t3._DrawingSettings_StrokeDashOffset_Get = e31.nl, t3._DrawingSettings_StrokeDashOffset_Set = e31.ol, t3._DrawingSettings_StrokeLineCap_Get = e31.pl, t3._DrawingSettings_StrokeLineCap_Set = e31.ql, t3._DrawingSettings_StrokeLineJoin_Get = e31.rl, t3._DrawingSettings_StrokeLineJoin_Set = e31.sl, t3._DrawingSettings_StrokeMiterLimit_Get = e31.tl, t3._DrawingSettings_StrokeMiterLimit_Set = e31.ul, t3._DrawingSettings_StrokeWidth_Get = e31.vl, t3._DrawingSettings_StrokeWidth_Set = e31.wl, t3._DrawingSettings_TextAntiAlias_Get = e31.xl, t3._DrawingSettings_TextAntiAlias_Set = e31.yl, t3._DrawingSettings_TextDirection_Get = e31.zl, t3._DrawingSettings_TextDirection_Set = e31.Al, t3._DrawingSettings_TextEncoding_Get = e31.Bl, t3._DrawingSettings_TextEncoding_Set = e31.Cl, t3._DrawingSettings_TextGravity_Get = e31.Dl, t3._DrawingSettings_TextGravity_Set = e31.El, t3._DrawingSettings_TextInterlineSpacing_Get = e31.Fl, t3._DrawingSettings_TextInterlineSpacing_Set = e31.Gl, t3._DrawingSettings_TextInterwordSpacing_Get = e31.Hl, t3._DrawingSettings_TextInterwordSpacing_Set = e31.Il, t3._DrawingSettings_TextKerning_Get = e31.Jl, t3._DrawingSettings_TextKerning_Set = e31.Kl, t3._DrawingSettings_TextUnderColor_Get = e31.Ll, t3._DrawingSettings_TextUnderColor_Set = e31.Ml, t3._DrawingSettings_SetAffine = e31.Nl, t3._DrawingSettings_SetFillPattern = e31.Ol, t3._DrawingSettings_SetStrokeDashArray = e31.Pl, t3._DrawingSettings_SetStrokePattern = e31.Ql, t3._DrawingSettings_SetText = e31.Rl, t3._MagickSettings_Create = e31.Sl, t3._MagickSettings_Dispose = e31.Tl, t3._MagickSettings_AntiAlias_Get = e31.Ul, t3._MagickSettings_AntiAlias_Set = e31.Vl, t3._MagickSettings_BackgroundColor_Get = e31.Wl, t3._MagickSettings_BackgroundColor_Set = e31.Xl, t3._MagickSettings_ColorSpace_Get = e31.Yl, t3._MagickSettings_ColorSpace_Set = e31.Zl, t3._MagickSettings_ColorType_Get = e31._l, t3._MagickSettings_ColorType_Set = e31.$l, t3._MagickSettings_Compression_Get = e31.am, t3._MagickSettings_Compression_Set = e31.bm, t3._MagickSettings_Debug_Get = e31.cm, t3._MagickSettings_Debug_Set = e31.dm, t3._MagickSettings_Density_Get = e31.em, t3._MagickSettings_Density_Set = e31.fm, t3._MagickSettings_Depth_Get = e31.gm, t3._MagickSettings_Depth_Set = e31.hm, t3._MagickSettings_Endian_Get = e31.im, t3._MagickSettings_Endian_Set = e31.jm, t3._MagickSettings_Extract_Get = e31.km, t3._MagickSettings_Extract_Set = e31.lm, t3._MagickSettings_Format_Get = e31.mm, t3._MagickSettings_Format_Set = e31.nm, t3._MagickSettings_FontPointsize_Get = e31.om, t3._MagickSettings_FontPointsize_Set = e31.pm, t3._MagickSettings_Interlace_Get = e31.qm, t3._MagickSettings_Interlace_Set = e31.rm, t3._MagickSettings_Monochrome_Get = e31.sm, t3._MagickSettings_Monochrome_Set = e31.tm, t3._MagickSettings_Verbose_Get = e31.um, t3._MagickSettings_Verbose_Set = e31.vm, t3._MagickSettings_SetColorFuzz = e31.wm, t3._MagickSettings_SetFileName = e31.xm, t3._MagickSettings_SetFont = e31.ym, t3._MagickSettings_SetNumberScenes = e31.zm, t3._MagickSettings_SetOption = e31.Am, t3._MagickSettings_SetPage = e31.Bm, t3._MagickSettings_SetPing = e31.Cm, t3._MagickSettings_SetQuality = e31.Dm, t3._MagickSettings_SetScenes = e31.Em, t3._MagickSettings_SetScene = e31.Fm, t3._MagickSettings_SetSize = e31.Gm, t3._MontageSettings_Create = e31.Hm, t3._MontageSettings_Dispose = e31.Im, t3._MontageSettings_SetBackgroundColor = e31.Jm, t3._MontageSettings_SetBorderColor = e31.Km, t3._MontageSettings_SetBorderWidth = e31.Lm, t3._MontageSettings_SetFillColor = e31.Mm, t3._MontageSettings_SetFont = e31.Nm, t3._MontageSettings_SetFontPointsize = e31.Om, t3._MontageSettings_SetFrameGeometry = e31.Pm, t3._MontageSettings_SetGeometry = e31.Qm, t3._MontageSettings_SetGravity = e31.Rm, t3._MontageSettings_SetShadow = e31.Sm, t3._MontageSettings_SetStrokeColor = e31.Tm, t3._MontageSettings_SetTextureFileName = e31.Um, t3._MontageSettings_SetTileGeometry = e31.Vm, t3._MontageSettings_SetTitle = e31.Wm, t3._QuantizeSettings_SetColors = e31.Xm, t3._QuantizeSettings_SetColorSpace = e31.Ym, t3._QuantizeSettings_SetDitherMethod = e31.Zm, t3._QuantizeSettings_SetMeasureErrors = e31._m, t3._QuantizeSettings_SetTreeDepth = e31.$m, t3._ChannelMoments_Centroid_Get = e31.an, t3._ChannelMoments_EllipseAngle_Get = e31.bn, t3._ChannelMoments_EllipseAxis_Get = e31.cn, t3._ChannelMoments_EllipseEccentricity_Get = e31.dn, t3._ChannelMoments_EllipseIntensity_Get = e31.en, t3._ChannelMoments_GetHuInvariants = e31.fn, t3._ChannelPerceptualHash_GetHuPhash = e31.gn, t3._ChannelStatistics_Depth_Get = e31.hn, t3._ChannelStatistics_Entropy_Get = e31.jn, t3._ChannelStatistics_Kurtosis_Get = e31.kn, t3._ChannelStatistics_Maximum_Get = e31.ln, t3._ChannelStatistics_Mean_Get = e31.mn, t3._ChannelStatistics_Minimum_Get = e31.nn, t3._ChannelStatistics_Skewness_Get = e31.on, t3._ChannelStatistics_StandardDeviation_Get = e31.pn, t3._Moments_DisposeList = e31.qn, t3._Moments_GetInstance = e31.rn, t3._PerceptualHash_DisposeList = e31.sn, t3._PerceptualHash_GetInstance = e31.tn, t3._Statistics_DisposeList = e31.un, t3._Statistics_GetInstance = e31.vn, t3._ConnectedComponent_DisposeList = e31.wn, t3._ConnectedComponent_GetArea = e31.xn, t3._ConnectedComponent_GetCentroid = e31.yn, t3._ConnectedComponent_GetColor = e31.zn, t3._ConnectedComponent_GetHeight = e31.An, t3._ConnectedComponent_GetId = e31.Bn, t3._ConnectedComponent_GetWidth = e31.Cn, t3._ConnectedComponent_GetX = e31.Dn, t3._ConnectedComponent_GetY = e31.En, t3._ConnectedComponent_GetInstance = e31.Fn, t3._MagickGeometry_Create = e31.Gn, t3._MagickGeometry_Dispose = e31.Hn, t3._MagickGeometry_X_Get = e31.In, t3._MagickGeometry_Y_Get = e31.Jn, t3._MagickGeometry_Width_Get = e31.Kn, t3._MagickGeometry_Height_Get = e31.Ln, t3._MagickGeometry_Initialize = e31.Mn, t3._MagickRectangle_Dispose = e31.Nn, t3._MagickRectangle_X_Get = e31.On, t3._MagickRectangle_X_Set = e31.Pn, t3._MagickRectangle_Y_Get = e31.Qn, t3._MagickRectangle_Y_Set = e31.Rn, t3._MagickRectangle_Width_Get = e31.Sn, t3._MagickRectangle_Width_Set = e31.Tn, t3._MagickRectangle_Height_Get = e31.Un, t3._MagickRectangle_Height_Set = e31.Vn, t3._MagickRectangle_FromPageSize = e31.Wn, t3._OffsetInfo_Create = e31.Xn, t3._OffsetInfo_Dispose = e31.Yn, t3._OffsetInfo_SetX = e31.Zn, t3._OffsetInfo_SetY = e31._n, t3._PointInfo_X_Get = e31.$n, t3._PointInfo_Y_Get = e31.ao, t3._PointInfoCollection_Create = e31.bo, t3._PointInfoCollection_Dispose = e31.co, t3._PointInfoCollection_GetX = e31.eo, t3._PointInfoCollection_GetY = e31.fo, t3._PointInfoCollection_Set = e31.go, t3._PrimaryInfo_Dispose = e31.ho, t3._PrimaryInfo_X_Get = e31.io, t3._PrimaryInfo_X_Set = e31.jo, t3._PrimaryInfo_Y_Get = e31.ko, t3._PrimaryInfo_Y_Set = e31.lo, t3._PrimaryInfo_Z_Get = e31.mo, t3._PrimaryInfo_Z_Set = e31.no, t3._StringInfo_Length_Get = e31.oo, t3._StringInfo_Datum_Get = e31.po, t3._TypeMetric_Dispose = e31.qo, t3._TypeMetric_Ascent_Get = e31.ro, t3._TypeMetric_Descent_Get = e31.so, t3._TypeMetric_MaxHorizontalAdvance_Get = e31.to, t3._TypeMetric_TextHeight_Get = e31.uo, t3._TypeMetric_TextWidth_Get = e31.vo, t3._TypeMetric_UnderlinePosition_Get = e31.wo, t3._TypeMetric_UnderlineThickness_Get = e31.xo, xi = e31.yo, $ = e31.zo, Si = e31.Ao, Ci = e31.Bo, wi = e31.Co, Ti = e31.Do, Ei = e31.Eo, Di = e31.Fo, Oi = e31.Go, ki = e31.pb, Ai = e31.Kb;
  }
  var Mi = {
    kb: me2,
    s: he2,
    v: ge2,
    e: ye2,
    l: be2,
    Na: xe2,
    ba: Se2,
    b: Ce2,
    ab: we2,
    i: Te2,
    Ga: H2,
    Ea: U2,
    Ha: et2,
    nb: tt2,
    Da: nt2,
    U: W2,
    Ca: ot2,
    wa: ct2,
    jb: lt2,
    Ka: ut2,
    za: dt2,
    Aa: ft2,
    S: pt2,
    ib: mt2,
    gb: ht2,
    hb: gt2,
    Ba: _t2,
    fb: vt2,
    oa: yt2,
    Ia: bt2,
    Wa: At2,
    ea: Pt2,
    Ta: Ft2,
    Z: Sn,
    Ra: On,
    F: jn,
    g: Nn,
    da: Ln,
    p: Wn,
    D: Gn,
    u: Kn,
    Sa: qn,
    W: tr,
    Xa: nr,
    Y: rr,
    Ua: ir,
    lb: ar,
    db: or,
    bb: sr,
    y: mr,
    t: En,
    Va: hr,
    x: gr,
    X: _r,
    G: vr,
    P: yr,
    w: br,
    E: xr,
    qa: Sr,
    ra: Dr,
    sa: Or,
    ob: kr,
    pa: Ar,
    ta: jr,
    Fa: Ir,
    $: Nr,
    eb: Rr,
    R: Mr,
    cb: Br,
    La: Wr,
    Ma: Gr,
    H: Jr,
    K: Yr,
    _: Xr,
    mb: Qr,
    aa: $r,
    ua: ei,
    ya: ti,
    T: ri,
    _a: Xi,
    ka: _a5,
    la: ga,
    r: Ki,
    a: Ii,
    c: Fi,
    h: Pi,
    k: Bi,
    $a: ha,
    I: Yi,
    d: Wi,
    N: Qi,
    q: Ui,
    Za: $i,
    Ya: na,
    L: sa,
    ma,
    Qa: ca,
    C: Gi,
    ja: qi,
    O: fa,
    V: la,
    z: Hi,
    xa: Vi,
    o: oa,
    m: Li,
    f: Ri,
    ha: ea,
    ga: ta,
    n: Ni,
    j: zi,
    B: Zi,
    M: ia,
    A: aa,
    Pa: ua,
    fa: ra,
    J: va,
    Oa: da,
    Q: ya,
    na: pa,
    ia: Ji,
    ca: ii,
    Ja: qr,
    va: ai
  };
  function Ni(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      T2(e31)(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Pi(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(e31)(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Fi(e31, t4, n3) {
    var r3 = S2();
    try {
      return T2(e31)(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ii(e31, t4) {
    var n3 = S2();
    try {
      return T2(e31)(t4);
    } catch (e32) {
      if (x2(n3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Li(e31, t4) {
    var n3 = S2();
    try {
      T2(e31)(t4);
    } catch (e32) {
      if (x2(n3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ri(e31, t4, n3) {
    var r3 = S2();
    try {
      T2(e31)(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function zi(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Bi(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Vi(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(e31)(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Hi(e31, t4) {
    var n3 = S2();
    try {
      return T2(e31)(t4);
    } catch (e32) {
      if (x2(n3), !(e32 instanceof g2)) throw e32;
      return $(1, 0), 0n;
    }
  }
  function Ui(e31, t4, n3, r3, i3, a3, o3, s3, c3) {
    var l3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3, a3, o3, s3, c3);
    } catch (e32) {
      if (x2(l3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Wi(e31, t4, n3, r3, i3, a3, o3) {
    var s3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3, a3, o3);
    } catch (e32) {
      if (x2(s3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Gi(e31, t4, n3, r3, i3) {
    var a3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3);
    } catch (e32) {
      if (x2(a3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ki(e31) {
    var t4 = S2();
    try {
      return T2(e31)();
    } catch (e32) {
      if (x2(t4), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function qi(e31, t4, n3) {
    var r3 = S2();
    try {
      return T2(e31)(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Ji(e31, t4, n3) {
    var r3 = S2();
    try {
      T2(e31)(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Yi(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Xi(e31, t4, n3) {
    var r3 = S2();
    try {
      return T2(e31)(t4, n3);
    } catch (e32) {
      if (x2(r3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Zi(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function Qi(e31, t4, n3, r3, i3, a3, o3, s3) {
    var c3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3, a3, o3, s3);
    } catch (e32) {
      if (x2(c3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function $i(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
    var u3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3, a3, o3, s3, c3, l3);
    } catch (e32) {
      if (x2(u3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ea(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      T2(e31)(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ta(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3) {
    var d3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3);
    } catch (e32) {
      if (x2(d3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function na(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3) {
    var d3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3);
    } catch (e32) {
      if (x2(d3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ra(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3) {
    var u3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3, a3, o3, s3, c3, l3);
    } catch (e32) {
      if (x2(u3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ia(e31, t4, n3, r3, i3, a3, o3) {
    var s3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3, a3, o3);
    } catch (e32) {
      if (x2(s3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function aa(e31, t4, n3, r3, i3, a3, o3, s3) {
    var c3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3, a3, o3, s3);
    } catch (e32) {
      if (x2(c3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function oa(e31) {
    var t4 = S2();
    try {
      T2(e31)();
    } catch (e32) {
      if (x2(t4), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function sa(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3) {
    var f3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3);
    } catch (e32) {
      if (x2(f3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ca(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function la(e31, t4) {
    var n3 = S2();
    try {
      return T2(e31)(t4);
    } catch (e32) {
      if (x2(n3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ua(e31, t4, n3, r3, i3, a3, o3, s3, c3) {
    var l3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3, a3, o3, s3, c3);
    } catch (e32) {
      if (x2(l3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function da(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3) {
    var f3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3);
    } catch (e32) {
      if (x2(f3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function fa(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(e31)(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function pa(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ma(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ha(e31, t4, n3, r3, i3, a3) {
    var o3 = S2();
    try {
      return T2(e31)(t4, n3, r3, i3, a3);
    } catch (e32) {
      if (x2(o3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ga(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(e31)(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function _a5(e31, t4, n3, r3) {
    var i3 = S2();
    try {
      return T2(e31)(t4, n3, r3);
    } catch (e32) {
      if (x2(i3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function va(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3) {
    var d3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3);
    } catch (e32) {
      if (x2(d3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ya(e31, t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3, f3, p3, m3, h3) {
    var ee3 = S2();
    try {
      T2(e31)(t4, n3, r3, i3, a3, o3, s3, c3, l3, u3, d3, f3, p3, m3, h3);
    } catch (e32) {
      if (x2(ee3), !(e32 instanceof g2)) throw e32;
      $(1, 0);
    }
  }
  function ba(e31) {
    e31 = Object.assign({}, e31);
    var t4 = (e32) => (t5) => e32(t5) >>> 0;
    return e31.rb = t4(e31.rb), e31.kk = t4(e31.kk), e31.yo = /* @__PURE__ */ ((e32) => (t5, n3) => e32(t5, n3) >>> 0)(e31.yo), e31._emscripten_stack_alloc = t4(e31._emscripten_stack_alloc), e31.Co = /* @__PURE__ */ ((e32) => () => e32() >>> 0)(e31.Co), e31.Go = t4(e31.Go), e31;
  }
  async function xa() {
    Ge2 && await We2(), !m2 && re2();
  }
  var Sa = await y2();
  return await xa(), t3;
}
var H = class {
  constructor(e30) {
    __publicField(this, "wasmBinary");
    __publicField(this, "instantiateWasm");
    __publicField(this, "locateFile");
    if (e30 instanceof URL) {
      if (e30.protocol !== "http:" && e30.protocol !== "https:") throw new y("Only http/https protocol is supported");
      this.locateFile = () => e30.href;
    } else e30 instanceof WebAssembly.Module ? this.instantiateWasm = (t3, n2) => {
      n2(new WebAssembly.Instance(e30, t3));
    } : this.wasmBinary = e30;
  }
};
var U = class {
  constructor() {
    __publicField(this, "api");
  }
  async _initialize(e30, t3, n2) {
    if (this.api !== void 0) return;
    let r2 = await e30(new H(t3));
    this.writeConfigurationFiles(r2, n2), C(r2, "MAGICK_CONFIGURE_PATH", (e31) => {
      C(r2, "/xml", (t4) => {
        r2._Environment_SetEnv(e31, t4), r2._Environment_Initialize(), this.api = r2;
      });
    });
  }
  static get _api() {
    if (!et.api) throw new y("`await initializeImageMagick` should be called to initialize the library");
    return et.api;
  }
  static set _api(e30) {
    et.api = e30;
  }
  static read(t3, n2, r2, i2) {
    return z._create((a2) => {
      let o2 = i2;
      if (typeof t3 != "string" && !e(t3)) typeof n2 == "number" && typeof r2 == "number" && a2.read(t3, n2, r2);
      else if (typeof n2 != "number" && typeof r2 != "number") {
        o2 = r2;
        let e30;
        n2 instanceof Ie ? e30 = n2 : typeof n2 == "string" ? (e30 = new Ie(), e30.format = n2) : o2 = n2, a2.read(t3, e30);
      }
      return o2(a2);
    });
  }
  static readCollection(e30, t3, n2) {
    return Be.use((r2) => {
      let i2 = n2, a2;
      return t3 instanceof Ie ? a2 = t3 : typeof t3 == "string" ? (a2 = new Ie(), a2.format = t3) : i2 = t3, r2.read(e30, a2), i2(r2);
    });
  }
  static readFromCanvas(e30, t3, n2) {
    return z._create((r2) => (r2.readFromCanvas(e30, n2), t3(r2)));
  }
  writeConfigurationFiles(e30, t3) {
    e30.FS.analyzePath("/xml").exists || e30.FS.mkdir("/xml");
    for (let n2 of t3.all()) {
      let t4 = e30.FS.open(`/xml/${n2.fileName}`, "w"), r2 = new TextEncoder().encode(n2.data);
      e30.FS.write(t4, r2, 0, r2.length), e30.FS.close(t4);
    }
  }
};
var et = new U();
async function tt(e30, t3) {
  await et._initialize(V, e30, t3 ?? r.default);
}
async function nt(e30, t3) {
  await et._initialize(B, e30, t3 ?? r.default);
}
var rt = class {
  constructor(e30, t3, n2) {
    __publicField(this, "origin");
    __publicField(this, "progress");
    __publicField(this, "cancel", false);
    this.origin = e30, this.progress = new L((t3 + 1) / (n2 * 100));
  }
};
var _a2;
var it = (_a2 = class {
  static setLogDelegate(t3) {
    _a2._logDelegate === 0 && t3 !== void 0 && (_a2._logDelegate = U._api.addFunction(_a2.logDelegate, "vii")), U._api._Magick_SetLogDelegate(t3 === void 0 ? 0 : _a2._logDelegate), _a2._onLog = t3;
  }
  static setProgressDelegate(t3) {
    _a2._progressDelegate === 0 && (this._progressDelegate = U._api.addFunction(_a2.progressDelegate, "iijji")), this._images[t3._instance.toString()] = t3, U._api._MagickImage_SetClientData(t3._instance, t3._instance), U._api._MagickImage_SetProgressDelegate(t3._instance, E(_a2._progressDelegate));
  }
  static removeProgressDelegate(t3) {
    U._api._MagickImage_SetClientData(t3._instance, U._api._NullPointer), U._api._MagickImage_SetProgressDelegate(t3._instance, U._api._NullPointer), delete _a2._images[t3._instance.toString()];
  }
  static logDelegate(t3, n2) {
    if (_a2._onLog === void 0) return;
    let r2 = S(E(n2), "");
    _a2._onLog(new p(t3, r2));
  }
  static progressDelegate(t3, n2, r2, i2) {
    let a2 = _a2._images[i2];
    if (a2 === void 0 || a2.onProgress === void 0) return 1;
    let o2 = Number(n2), s2 = Number(r2), c2 = new rt(S(E(t3)), o2, s2);
    return a2.onProgress(c2), +!c2.cancel;
  }
}, __publicField(_a2, "_logDelegate", 0), __publicField(_a2, "_onLog"), __publicField(_a2, "_progressDelegate", 0), __publicField(_a2, "_images", {}), _a2);
var _a3;
var at = (_a3 = class {
  constructor(e30, t3, n2, r2, i2, a2, o2, s2) {
    __publicField(this, "description");
    __publicField(this, "format");
    __publicField(this, "mimeType");
    __publicField(this, "moduleFormat");
    __publicField(this, "supportsMultipleFrames");
    __publicField(this, "supportsReading");
    __publicField(this, "supportsWriting");
    __publicField(this, "version");
    this.format = e30, this.description = t3, this.mimeType = n2, this.moduleFormat = r2, this.supportsMultipleFrames = i2, this.supportsReading = a2, this.supportsWriting = o2, this.version = s2;
  }
  static get all() {
    return _a3._allFormats === void 0 && (_a3._allFormats = _a3.loadFormats()), _a3._allFormats;
  }
  static loadFormats() {
    return j.usePointer((t3) => Te.use((n2) => {
      let r2 = U._api._MagickFormatInfo_CreateList(n2.ptr, t3), i2 = n2.value;
      try {
        let n3 = Array(Number(i2)), a2 = Object.values(N);
        for (let o2 = 0; o2 < i2; o2++) {
          let i3 = U._api._MagickFormatInfo_GetInfo(r2, E(o2), t3), s2 = S(U._api._MagickFormatInfo_Format_Get(i3)), c2 = _a3.convertFormat(s2, a2), l2 = S(U._api._MagickFormatInfo_Description_Get(i3), ""), u2 = S(U._api._MagickFormatInfo_MimeType_Get(i3)), d2 = S(U._api._MagickFormatInfo_Module_Get(i3)), f2 = _a3.convertFormat(d2, a2), p2 = U._api._MagickFormatInfo_SupportsMultipleFrames_Get(i3) == 1, m2 = U._api._MagickFormatInfo_SupportsReading_Get(i3) == 1, h2 = U._api._MagickFormatInfo_SupportsWriting_Get(i3) == 1, g2 = S(U._api._MagickFormatInfo_Version_Get(i3));
          n3[o2] = new _a3(c2, l2, u2, f2, p2, m2, h2, g2);
        }
        return n3;
      } finally {
        U._api._MagickFormatInfo_DisposeList(r2, i2);
      }
    }));
  }
  static convertFormat(e30, t3) {
    return e30 === null ? N.Unknown : t3.includes(e30) ? e30 : N.Unknown;
  }
}, __publicField(_a3, "_allFormats"), _a3);
var W = {
  None: 0,
  Accelerate: 1,
  Annotate: 2,
  Blob: 4,
  Cache: 8,
  Coder: 16,
  Configure: 32,
  Deprecate: 64,
  Draw: 128,
  Exception: 256,
  Image: 512,
  Locale: 1024,
  Module: 2048,
  Pixel: 4096,
  Policy: 8192,
  Resource: 16384,
  Trace: 32768,
  Transform: 65536,
  User: 131072,
  Wand: 262144,
  Detailed: 2147450879,
  get All() {
    return this.Detailed | this.Trace;
  }
};
var _a4;
var ot = (_a4 = class {
  static get delegates() {
    return S(U._api._Magick_Delegates_Get(), "Unknown");
  }
  static get features() {
    return S(U._api._Magick_Features_Get(), " ").slice(0, -1);
  }
  static get imageMagickVersion() {
    return S(U._api._Magick_ImageMagickVersion_Get(), "Unknown");
  }
  static get supportedFormats() {
    return at.all;
  }
  static addFont(e30, t3) {
    let n2 = U._api.FS;
    n2.analyzePath("/fonts").exists || n2.mkdir("/fonts");
    let r2 = n2.open(`/fonts/${e30}`, "w");
    n2.write(r2, t3, 0, t3.length), n2.close(r2);
  }
  static setLogEvents(t3) {
    let n2 = t3 == W.None ? void 0 : _a4.logDelegate;
    it.setLogDelegate(n2), w(_a4.getEventTypeString(t3), (e30) => U._api._Magick_SetLogEvents(e30));
  }
  static _getFontFileName(e30) {
    let t3 = `/fonts/${e30}`;
    if (!U._api.FS.analyzePath(t3).exists) throw `Unable to find a font with the name '${e30}', register it with the addFont method of the Magick class.`;
    return t3;
  }
  static getEventTypeString(e30) {
    if (e30 == W.All) return "All,Trace";
    if (e30 == W.Detailed) return "All";
    switch (e30) {
      case W.Accelerate:
        return "Accelerate";
      case W.Annotate:
        return "Annotate";
      case W.Blob:
        return "Blob";
      case W.Cache:
        return "Cache";
      case W.Coder:
        return "Coder";
      case W.Configure:
        return "Configure";
      case W.Deprecate:
        return "Deprecate";
      case W.Draw:
        return "Draw";
      case W.Exception:
        return "Exception";
      case W.Image:
        return "Image";
      case W.Locale:
        return "Locale";
      case W.Module:
        return "Module";
      case W.Pixel:
        return "Pixel";
      case W.Policy:
        return "Policy";
      case W.Resource:
        return "Resource";
      case W.Trace:
        return "Trace";
      case W.Transform:
        return "Transform";
      case W.User:
        return "User";
      case W.Wand:
        return "Wand";
      case W.None:
      default:
        return "None";
    }
  }
  static logDelegate(t3) {
    _a4.onLog !== void 0 && _a4.onLog(t3);
  }
}, __publicField(_a4, "onLog"), __publicField(_a4, "resetRandomSeed", () => U._api._Magick_ResetRandomSeed()), __publicField(_a4, "setRandomSeed", (e30) => U._api._Magick_SetRandomSeed(e30)), _a4);
var st = class {
  constructor(e30) {
    __publicField(this, "_font");
    this._font = e30;
  }
  get font() {
    return this._font;
  }
  draw(e30) {
    let t3 = ot._getFontFileName(this._font);
    e30.font(t3);
  }
};
var ct = class {
  constructor(e30) {
    __publicField(this, "_gravity");
    this._gravity = e30;
  }
  get gravity() {
    return this._gravity;
  }
  draw(e30) {
    e30.gravity(this._gravity);
  }
};
var lt = class {
  constructor(e30, t3, n2, r2) {
    __publicField(this, "_startX");
    __publicField(this, "_startY");
    __publicField(this, "_endX");
    __publicField(this, "_endY");
    this._startX = e30, this._startY = t3, this._endX = n2, this._endY = r2;
  }
  get startX() {
    return this._startX;
  }
  get startY() {
    return this._startY;
  }
  get endX() {
    return this._endX;
  }
  get endY() {
    return this._endY;
  }
  draw(e30) {
    e30.line(this._startX, this._startY, this._endX, this._endY);
  }
};
var ut = class {
  constructor(e30) {
    __publicField(this, "_paths", []);
    this._paths = e30;
  }
  draw(e30) {
    e30.pathStart();
    for (let t3 of this._paths) t3.draw(e30);
    e30.pathFinish();
  }
};
var dt = class {
  constructor(e30, t3) {
    __publicField(this, "_x");
    __publicField(this, "_y");
    this._x = e30, this._y = t3;
  }
  get x() {
    return this._x;
  }
  get y() {
    return this._y;
  }
  draw(e30) {
    e30.point(this._x, this._y);
  }
};
var ft = class {
  constructor(e30, t3, n2, r2) {
    __publicField(this, "_upperLeftX");
    __publicField(this, "_upperLeftY");
    __publicField(this, "_lowerRightX");
    __publicField(this, "_lowerRightY");
    this._upperLeftX = e30, this._upperLeftY = t3, this._lowerRightX = n2, this._lowerRightY = r2;
  }
  get upperLeftX() {
    return this._upperLeftX;
  }
  get upperLeftY() {
    return this._upperLeftY;
  }
  get lowerRightX() {
    return this._lowerRightX;
  }
  get lowerRightY() {
    return this._lowerRightY;
  }
  draw(e30) {
    e30.rectangle(this._upperLeftX, this._upperLeftY, this._lowerRightX, this._lowerRightY);
  }
};
var pt = class {
  constructor(e30, t3, n2, r2, i2, a2) {
    __publicField(this, "_upperLeftX");
    __publicField(this, "_upperLeftY");
    __publicField(this, "_lowerRightX");
    __publicField(this, "_lowerRightY");
    __publicField(this, "_cornerWidth");
    __publicField(this, "_cornerHeight");
    this._upperLeftX = e30, this._upperLeftY = t3, this._lowerRightX = n2, this._lowerRightY = r2, this._cornerWidth = i2, this._cornerHeight = a2;
  }
  get upperLeftX() {
    return this._upperLeftX;
  }
  get upperLeftY() {
    return this._upperLeftY;
  }
  get lowerRightX() {
    return this._lowerRightX;
  }
  get lowerRightY() {
    return this._lowerRightY;
  }
  get cornerWidth() {
    return this._cornerWidth;
  }
  get cornerHeight() {
    return this._cornerHeight;
  }
  draw(e30) {
    e30.roundRectangle(this._upperLeftX, this._upperLeftY, this._lowerRightX, this._lowerRightY, this._cornerWidth, this._cornerHeight);
  }
};
var mt = class {
  constructor(e30) {
    __publicField(this, "_color");
    this._color = e30;
  }
  get color() {
    return this._color;
  }
  draw(e30) {
    e30.strokeColor(this._color);
  }
};
var ht = class {
  constructor(e30) {
    __publicField(this, "_dash", []);
    this._dash = [...e30];
  }
  get dash() {
    return this._dash;
  }
  draw(e30) {
    e30.strokeDashArray(this._dash);
  }
};
var gt = class {
  constructor(e30) {
    __publicField(this, "_offset");
    this._offset = e30;
  }
  get offset() {
    return this._offset;
  }
  draw(e30) {
    e30.strokeDashOffset(this._offset);
  }
};
var _t = class {
  constructor(e30) {
    __publicField(this, "_width");
    this._width = e30;
  }
  get width() {
    return this._width;
  }
  draw(e30) {
    e30.strokeWidth(this._width);
  }
};
var vt = class {
  constructor(e30) {
    __publicField(this, "_alignment");
    this._alignment = e30;
  }
  get alignment() {
    return this._alignment;
  }
  draw(e30) {
    e30.textAlignment(this._alignment);
  }
};
var yt = class e26 {
  constructor(e30) {
    __publicField(this, "_isEnabled");
    this._isEnabled = e30;
  }
  static get disabled() {
    return new e26(false);
  }
  static get enabled() {
    return new e26(true);
  }
  get isEnabled() {
    return this._isEnabled;
  }
  draw(e30) {
    e30.textAntialias(this._isEnabled);
  }
};
var bt = class {
  constructor(e30) {
    __publicField(this, "_decoration");
    this._decoration = e30;
  }
  get decoration() {
    return this._decoration;
  }
  draw(e30) {
    e30.textDecoration(this._decoration);
  }
};
var xt = class {
  constructor(e30) {
    __publicField(this, "_spacing");
    this._spacing = e30;
  }
  get spacing() {
    return this._spacing;
  }
  draw(e30) {
    e30.textInterlineSpacing(this._spacing);
  }
};
var St = class {
  constructor(e30) {
    __publicField(this, "_spacing");
    this._spacing = e30;
  }
  get spacing() {
    return this._spacing;
  }
  draw(e30) {
    e30.textInterwordspacing(this._spacing);
  }
};
var Ct = class {
  constructor(e30) {
    __publicField(this, "_kerning");
    this._kerning = e30;
  }
  get kerning() {
    return this._kerning;
  }
  draw(e30) {
    e30.textKerning(this._kerning);
  }
};
var wt = class {
  constructor(e30) {
    __publicField(this, "_color");
    this._color = e30;
  }
  get color() {
    return this._color;
  }
  draw(e30) {
    e30.textUnderColor(this._color);
  }
};
var Tt = class {
  constructor(e30, t3, n2) {
    __publicField(this, "_x");
    __publicField(this, "_y");
    __publicField(this, "_value");
    this._x = e30, this._y = t3, this._value = n2;
  }
  get x() {
    return this._x;
  }
  get y() {
    return this._y;
  }
  get value() {
    return this._value;
  }
  draw(e30) {
    e30.text(this._x, this._y, this._value);
  }
};
var Et = class {
  static get None() {
    return new T(0, 0, 0, 0);
  }
  static get Transparent() {
    return new T(0, 0, 0, 0);
  }
  static get AliceBlue() {
    return new T(240, 248, 255, 255);
  }
  static get AntiqueWhite() {
    return new T(250, 235, 215, 255);
  }
  static get Aqua() {
    return new T(0, 255, 255, 255);
  }
  static get Aquamarine() {
    return new T(127, 255, 212, 255);
  }
  static get Azure() {
    return new T(240, 255, 255, 255);
  }
  static get Beige() {
    return new T(245, 245, 220, 255);
  }
  static get Bisque() {
    return new T(255, 228, 196, 255);
  }
  static get Black() {
    return new T(0, 0, 0, 255);
  }
  static get BlanchedAlmond() {
    return new T(255, 235, 205, 255);
  }
  static get Blue() {
    return new T(0, 0, 255, 255);
  }
  static get BlueViolet() {
    return new T(138, 43, 226, 255);
  }
  static get Brown() {
    return new T(165, 42, 42, 255);
  }
  static get BurlyWood() {
    return new T(222, 184, 135, 255);
  }
  static get CadetBlue() {
    return new T(95, 158, 160, 255);
  }
  static get Chartreuse() {
    return new T(127, 255, 0, 255);
  }
  static get Chocolate() {
    return new T(210, 105, 30, 255);
  }
  static get Coral() {
    return new T(255, 127, 80, 255);
  }
  static get CornflowerBlue() {
    return new T(100, 149, 237, 255);
  }
  static get Cornsilk() {
    return new T(255, 248, 220, 255);
  }
  static get Crimson() {
    return new T(220, 20, 60, 255);
  }
  static get Cyan() {
    return new T(0, 255, 255, 255);
  }
  static get DarkBlue() {
    return new T(0, 0, 139, 255);
  }
  static get DarkCyan() {
    return new T(0, 139, 139, 255);
  }
  static get DarkGoldenrod() {
    return new T(184, 134, 11, 255);
  }
  static get DarkGray() {
    return new T(169, 169, 169, 255);
  }
  static get DarkGreen() {
    return new T(0, 100, 0, 255);
  }
  static get DarkKhaki() {
    return new T(189, 183, 107, 255);
  }
  static get DarkMagenta() {
    return new T(139, 0, 139, 255);
  }
  static get DarkOliveGreen() {
    return new T(85, 107, 47, 255);
  }
  static get DarkOrange() {
    return new T(255, 140, 0, 255);
  }
  static get DarkOrchid() {
    return new T(153, 50, 204, 255);
  }
  static get DarkRed() {
    return new T(139, 0, 0, 255);
  }
  static get DarkSalmon() {
    return new T(233, 150, 122, 255);
  }
  static get DarkSeaGreen() {
    return new T(143, 188, 143, 255);
  }
  static get DarkSlateBlue() {
    return new T(72, 61, 139, 255);
  }
  static get DarkSlateGray() {
    return new T(47, 79, 79, 255);
  }
  static get DarkTurquoise() {
    return new T(0, 206, 209, 255);
  }
  static get DarkViolet() {
    return new T(148, 0, 211, 255);
  }
  static get DeepPink() {
    return new T(255, 20, 147, 255);
  }
  static get DeepSkyBlue() {
    return new T(0, 191, 255, 255);
  }
  static get DimGray() {
    return new T(105, 105, 105, 255);
  }
  static get DodgerBlue() {
    return new T(30, 144, 255, 255);
  }
  static get Firebrick() {
    return new T(178, 34, 34, 255);
  }
  static get FloralWhite() {
    return new T(255, 250, 240, 255);
  }
  static get ForestGreen() {
    return new T(34, 139, 34, 255);
  }
  static get Fuchsia() {
    return new T(255, 0, 255, 255);
  }
  static get Gainsboro() {
    return new T(220, 220, 220, 255);
  }
  static get GhostWhite() {
    return new T(248, 248, 255, 255);
  }
  static get Gold() {
    return new T(255, 215, 0, 255);
  }
  static get Goldenrod() {
    return new T(218, 165, 32, 255);
  }
  static get Gray() {
    return new T(128, 128, 128, 255);
  }
  static get Green() {
    return new T(0, 128, 0, 255);
  }
  static get GreenYellow() {
    return new T(173, 255, 47, 255);
  }
  static get Honeydew() {
    return new T(240, 255, 240, 255);
  }
  static get HotPink() {
    return new T(255, 105, 180, 255);
  }
  static get IndianRed() {
    return new T(205, 92, 92, 255);
  }
  static get Indigo() {
    return new T(75, 0, 130, 255);
  }
  static get Ivory() {
    return new T(255, 255, 240, 255);
  }
  static get Khaki() {
    return new T(240, 230, 140, 255);
  }
  static get Lavender() {
    return new T(230, 230, 250, 255);
  }
  static get LavenderBlush() {
    return new T(255, 240, 245, 255);
  }
  static get LawnGreen() {
    return new T(124, 252, 0, 255);
  }
  static get LemonChiffon() {
    return new T(255, 250, 205, 255);
  }
  static get LightBlue() {
    return new T(173, 216, 230, 255);
  }
  static get LightCoral() {
    return new T(240, 128, 128, 255);
  }
  static get LightCyan() {
    return new T(224, 255, 255, 255);
  }
  static get LightGoldenrodYellow() {
    return new T(250, 250, 210, 255);
  }
  static get LightGreen() {
    return new T(144, 238, 144, 255);
  }
  static get LightGray() {
    return new T(211, 211, 211, 255);
  }
  static get LightPink() {
    return new T(255, 182, 193, 255);
  }
  static get LightSalmon() {
    return new T(255, 160, 122, 255);
  }
  static get LightSeaGreen() {
    return new T(32, 178, 170, 255);
  }
  static get LightSkyBlue() {
    return new T(135, 206, 250, 255);
  }
  static get LightSlateGray() {
    return new T(119, 136, 153, 255);
  }
  static get LightSteelBlue() {
    return new T(176, 196, 222, 255);
  }
  static get LightYellow() {
    return new T(255, 255, 224, 255);
  }
  static get Lime() {
    return new T(0, 255, 0, 255);
  }
  static get LimeGreen() {
    return new T(50, 205, 50, 255);
  }
  static get Linen() {
    return new T(250, 240, 230, 255);
  }
  static get Magenta() {
    return new T(255, 0, 255, 255);
  }
  static get Maroon() {
    return new T(128, 0, 0, 255);
  }
  static get MediumAquamarine() {
    return new T(102, 205, 170, 255);
  }
  static get MediumBlue() {
    return new T(0, 0, 205, 255);
  }
  static get MediumOrchid() {
    return new T(186, 85, 211, 255);
  }
  static get MediumPurple() {
    return new T(147, 112, 219, 255);
  }
  static get MediumSeaGreen() {
    return new T(60, 179, 113, 255);
  }
  static get MediumSlateBlue() {
    return new T(123, 104, 238, 255);
  }
  static get MediumSpringGreen() {
    return new T(0, 250, 154, 255);
  }
  static get MediumTurquoise() {
    return new T(72, 209, 204, 255);
  }
  static get MediumVioletRed() {
    return new T(199, 21, 133, 255);
  }
  static get MidnightBlue() {
    return new T(25, 25, 112, 255);
  }
  static get MintCream() {
    return new T(245, 255, 250, 255);
  }
  static get MistyRose() {
    return new T(255, 228, 225, 255);
  }
  static get Moccasin() {
    return new T(255, 228, 181, 255);
  }
  static get NavajoWhite() {
    return new T(255, 222, 173, 255);
  }
  static get Navy() {
    return new T(0, 0, 128, 255);
  }
  static get OldLace() {
    return new T(253, 245, 230, 255);
  }
  static get Olive() {
    return new T(128, 128, 0, 255);
  }
  static get OliveDrab() {
    return new T(107, 142, 35, 255);
  }
  static get Orange() {
    return new T(255, 165, 0, 255);
  }
  static get OrangeRed() {
    return new T(255, 69, 0, 255);
  }
  static get Orchid() {
    return new T(218, 112, 214, 255);
  }
  static get PaleGoldenrod() {
    return new T(238, 232, 170, 255);
  }
  static get PaleGreen() {
    return new T(152, 251, 152, 255);
  }
  static get PaleTurquoise() {
    return new T(175, 238, 238, 255);
  }
  static get PaleVioletRed() {
    return new T(219, 112, 147, 255);
  }
  static get PapayaWhip() {
    return new T(255, 239, 213, 255);
  }
  static get PeachPuff() {
    return new T(255, 218, 185, 255);
  }
  static get Peru() {
    return new T(205, 133, 63, 255);
  }
  static get Pink() {
    return new T(255, 192, 203, 255);
  }
  static get Plum() {
    return new T(221, 160, 221, 255);
  }
  static get PowderBlue() {
    return new T(176, 224, 230, 255);
  }
  static get Purple() {
    return new T(128, 0, 128, 255);
  }
  static get RebeccaPurple() {
    return new T(102, 51, 153, 255);
  }
  static get Red() {
    return new T(255, 0, 0, 255);
  }
  static get RosyBrown() {
    return new T(188, 143, 143, 255);
  }
  static get RoyalBlue() {
    return new T(65, 105, 225, 255);
  }
  static get SaddleBrown() {
    return new T(139, 69, 19, 255);
  }
  static get Salmon() {
    return new T(250, 128, 114, 255);
  }
  static get SandyBrown() {
    return new T(244, 164, 96, 255);
  }
  static get SeaGreen() {
    return new T(46, 139, 87, 255);
  }
  static get SeaShell() {
    return new T(255, 245, 238, 255);
  }
  static get Sienna() {
    return new T(160, 82, 45, 255);
  }
  static get Silver() {
    return new T(192, 192, 192, 255);
  }
  static get SkyBlue() {
    return new T(135, 206, 235, 255);
  }
  static get SlateBlue() {
    return new T(106, 90, 205, 255);
  }
  static get SlateGray() {
    return new T(112, 128, 144, 255);
  }
  static get Snow() {
    return new T(255, 250, 250, 255);
  }
  static get SpringGreen() {
    return new T(0, 255, 127, 255);
  }
  static get SteelBlue() {
    return new T(70, 130, 180, 255);
  }
  static get Tan() {
    return new T(210, 180, 140, 255);
  }
  static get Teal() {
    return new T(0, 128, 128, 255);
  }
  static get Thistle() {
    return new T(216, 191, 216, 255);
  }
  static get Tomato() {
    return new T(255, 99, 71, 255);
  }
  static get Turquoise() {
    return new T(64, 224, 208, 255);
  }
  static get Violet() {
    return new T(238, 130, 238, 255);
  }
  static get Wheat() {
    return new T(245, 222, 179, 255);
  }
  static get White() {
    return new T(255, 255, 255, 255);
  }
  static get WhiteSmoke() {
    return new T(245, 245, 245, 255);
  }
  static get Yellow() {
    return new T(255, 255, 0, 255);
  }
  static get YellowGreen() {
    return new T(154, 205, 50, 255);
  }
};
var Dt = class {
  constructor(e30, t3) {
    __publicField(this, "_x");
    __publicField(this, "_y");
    this._x = e30, this._y = t3;
  }
  get x() {
    return this._x;
  }
  get y() {
    return this._y;
  }
  draw(e30) {
    e30.pathLineToAbs(this._x, this._y);
  }
};
var Ot = class {
  constructor(e30, t3) {
    __publicField(this, "_x");
    __publicField(this, "_y");
    this._x = e30, this._y = t3;
  }
  get x() {
    return this._x;
  }
  get y() {
    return this._y;
  }
  draw(e30) {
    e30.pathLineToRel(this._x, this._y);
  }
};
var kt = class {
  constructor(e30, t3) {
    __publicField(this, "_x");
    __publicField(this, "_y");
    this._x = e30, this._y = t3;
  }
  get x() {
    return this._x;
  }
  get y() {
    return this._y;
  }
  draw(e30) {
    e30.pathMoveToAbs(this._x, this._y);
  }
};
var At = class {
  constructor(e30, t3) {
    __publicField(this, "_x");
    __publicField(this, "_y");
    this._x = e30, this._y = t3;
  }
  get x() {
    return this._x;
  }
  get y() {
    return this._y;
  }
  draw(e30) {
    e30.pathMoveToRel(this._x, this._y);
  }
};
var G = class {
  constructor(e30) {
    __publicField(this, "_drawables");
    __publicField(this, "_paths", []);
    this._drawables = e30;
  }
  drawables() {
    return this._drawables === void 0 ? new K().path(this._paths) : this._drawables.path(this._paths);
  }
  lineToAbs(e30, t3) {
    return this._paths.push(new Dt(e30, t3)), this;
  }
  lineToRel(e30, t3) {
    return this._paths.push(new Ot(e30, t3)), this;
  }
  moveToAbs(e30, t3) {
    return this._paths.push(new kt(e30, t3)), this;
  }
  moveToRel(e30, t3) {
    return this._paths.push(new At(e30, t3)), this;
  }
};
var K = class {
  constructor() {
    __publicField(this, "_drawables", []);
  }
  affine(e30 = 1, t3 = 1, n2 = 0, r2 = 0, i2 = 0, a2 = 0) {
    return this._drawables.push(new o(e30, t3, n2, r2, i2, a2)), this;
  }
  color(e30, t3, n2) {
    return this._drawables.push(new c(e30, t3, n2)), this;
  }
  borderColor(e30) {
    return this._drawables.push(new s(e30)), this;
  }
  disableTextAntiAlias() {
    return this._drawables.push(yt.disabled), this;
  }
  draw(e30) {
    return e30.draw(this._drawables), this;
  }
  enableTextAntiAlias() {
    return this._drawables.push(yt.enabled), this;
  }
  fillColor(e30) {
    return this._drawables.push(new l(e30)), this;
  }
  fillOpacity(e30) {
    return this._drawables.push(new u(e30)), this;
  }
  fillRule(e30) {
    return this._drawables.push(new d(e30)), this;
  }
  font(e30) {
    return this._drawables.push(new st(e30)), this;
  }
  fontPointSize(e30) {
    return this._drawables.push(new f(e30)), this;
  }
  fontTypeMetrics(e30, t3 = false) {
    return z._create((n2) => (n2.read(Et.Transparent, 1, 1), Oe._use(n2, (n3) => (n3.draw(this._drawables), n3.fontTypeMetrics(e30, t3)))));
  }
  gravity(e30) {
    return this._drawables.push(new ct(e30)), this;
  }
  line(e30, t3, n2, r2) {
    return this._drawables.push(new lt(e30, t3, n2, r2)), this;
  }
  path(e30) {
    return this._drawables.push(new ut(e30)), this;
  }
  paths() {
    return new G(this);
  }
  point(e30, t3) {
    return this._drawables.push(new dt(e30, t3)), this;
  }
  rectangle(e30, t3, n2, r2) {
    return this._drawables.push(new ft(e30, t3, n2, r2)), this;
  }
  roundRectangle(e30, t3, n2, r2, i2, a2) {
    return this._drawables.push(new pt(e30, t3, n2, r2, i2, a2)), this;
  }
  strokeColor(e30) {
    return this._drawables.push(new mt(e30)), this;
  }
  strokeDashArray(e30) {
    return this._drawables.push(new ht(e30)), this;
  }
  strokeDashOffset(e30) {
    return this._drawables.push(new gt(e30)), this;
  }
  strokeWidth(e30) {
    return this._drawables.push(new _t(e30)), this;
  }
  text(e30, t3, n2) {
    return this._drawables.push(new Tt(e30, t3, n2)), this;
  }
  textAlignment(e30) {
    return this._drawables.push(new vt(e30)), this;
  }
  textDecoration(e30) {
    return this._drawables.push(new bt(e30)), this;
  }
  textInterlineSpacing(e30) {
    return this._drawables.push(new xt(e30)), this;
  }
  textInterwordSpacing(e30) {
    return this._drawables.push(new St(e30)), this;
  }
  textKerning(e30) {
    return this._drawables.push(new Ct(e30)), this;
  }
  textUnderColor(e30) {
    return this._drawables.push(new wt(e30)), this;
  }
};
var q = {
  Undefined: 0,
  Kapur: 1,
  OTSU: 2,
  Triangle: 3
};
var J = {
  Undefined: 0,
  Direct: 1,
  Pseudo: 2
};
var jt = {
  Undefined: 0,
  Bilevel: 1,
  Grayscale: 2,
  GrayscaleAlpha: 3,
  Palette: 4,
  PaletteAlpha: 5,
  TrueColor: 6,
  TrueColorAlpha: 7,
  ColorSeparation: 8,
  ColorSeparationAlpha: 9,
  Optimize: 10,
  PaletteBilevelAlpha: 11
};
var Y = {
  Undefined: 0,
  Add: 1,
  Conjugate: 2,
  Divide: 3,
  MagnitudePhase: 4,
  Multiply: 5,
  RealImaginary: 6,
  Subtract: 7
};
var Mt = {
  Undefined: 0,
  B44A: 1,
  B44: 2,
  BZip: 3,
  DXT1: 4,
  DXT3: 5,
  DXT5: 6,
  Fax: 7,
  Group4: 8,
  JBIG1: 9,
  JBIG2: 10,
  JPEG2000: 11,
  JPEG: 12,
  LosslessJPEG: 13,
  LZMA: 14,
  LZW: 15,
  NoCompression: 16,
  Piz: 17,
  Pxr24: 18,
  RLE: 19,
  Zip: 20,
  ZipS: 21,
  Zstd: 22,
  WebP: 23,
  DWAA: 24,
  DWAB: 25,
  BC7: 26,
  BC5: 27
};
var Nt = {
  Undefined: 0,
  Affine: 1,
  AffineProjection: 2,
  ScaleRotateTranslate: 3,
  Perspective: 4,
  PerspectiveProjection: 5,
  BilinearForward: 6,
  BilinearReverse: 7,
  Polynomial: 8,
  Arc: 9,
  Polar: 10,
  DePolar: 11,
  Cylinder2Plane: 12,
  Plane2Cylinder: 13,
  Barrel: 14,
  BarrelInverse: 15,
  Shepards: 16,
  Resize: 17,
  Sentinel: 18,
  RigidAffine: 19
};
var Pt = {
  Undefined: 0,
  LSB: 1,
  MSB: 2
};
var Ft = {
  Undefined: 0,
  Absolute: 1,
  Fuzz: 2,
  MeanAbsolute: 3,
  MeanErrorPerPixel: 4,
  MeanSquared: 5,
  NormalizedCrossCorrelation: 6,
  PeakAbsolute: 7,
  PeakSignalToNoiseRatio: 8,
  PerceptualHash: 9,
  RootMeanSquared: 10,
  StructuralSimilarity: 11,
  StructuralDissimilarity: 12,
  PixelDifferenceCount: 13
};
var It = {
  Undefined: 0,
  Arcsin: 1,
  Arctan: 2,
  Polynomial: 3,
  Sinusoid: 4
};
var Lt = {
  Undefined: 0,
  Abs: 1,
  Add: 2,
  AddModulus: 3,
  And: 4,
  Cosine: 5,
  Divide: 6,
  Exponential: 7,
  GaussianNoise: 8,
  ImpulseNoise: 9,
  LaplacianNoise: 10,
  LeftShift: 11,
  Log: 12,
  Max: 13,
  Mean: 14,
  Median: 15,
  Min: 16,
  MultiplicativeNoise: 17,
  Multiply: 18,
  Or: 19,
  PoissonNoise: 20,
  Pow: 21,
  RightShift: 22,
  RootMeanSquare: 23,
  Set: 24,
  Sine: 25,
  Subtract: 26,
  Sum: 27,
  ThresholdBlack: 28,
  Threshold: 29,
  ThresholdWhite: 30,
  UniformNoise: 31,
  Xor: 32,
  InverseLog: 33
};
var Rt = {
  Undefined: 0,
  Point: 1,
  Box: 2,
  Triangle: 3,
  Hermite: 4,
  Hann: 5,
  Hamming: 6,
  Blackman: 7,
  Gaussian: 8,
  Quadratic: 9,
  Cubic: 10,
  Catrom: 11,
  Mitchell: 12,
  Jinc: 13,
  Sinc: 14,
  SincFast: 15,
  Kaiser: 16,
  Welch: 17,
  Parzen: 18,
  Bohman: 19,
  Bartlett: 20,
  Lagrange: 21,
  Lanczos: 22,
  LanczosSharp: 23,
  Lanczos2: 24,
  Lanczos2Sharp: 25,
  Robidoux: 26,
  RobidouxSharp: 27,
  Cosine: 28,
  Spline: 29,
  LanczosRadius: 30,
  CubicSpline: 31,
  MagicKernelSharp2013: 32,
  MagicKernelSharp2021: 33
};
var zt = {
  Undefined: 0,
  None: 1,
  Background: 2,
  Previous: 3
};
var Bt = {
  Undefined: 0,
  NoInterlace: 1,
  Line: 2,
  Plane: 3,
  Partition: 4,
  Gif: 5,
  Jpeg: 6,
  Png: 7
};
var Vt = {
  Undefined: "Undefined",
  Unity: "Unity",
  Gaussian: "Gaussian",
  DoG: "DoG",
  LoG: "LoG",
  Blur: "Blur",
  Comet: "Comet",
  Binomial: "Binomial",
  Laplacian: "Laplacian",
  Sobel: "Sobel",
  FreiChen: "FreiChen",
  Roberts: "Roberts",
  Prewitt: "Prewitt",
  Compass: "Compass",
  Kirsch: "Kirsch",
  Diamond: "Diamond",
  Square: "Square",
  Rectangle: "Rectangle",
  Octagon: "Octagon",
  Disk: "Disk",
  Plus: "Plus",
  Cross: "Cross",
  Ring: "Ring",
  Peaks: "Peaks",
  Edges: "Edges",
  Corners: "Corners",
  Diagonals: "Diagonals",
  LineEnds: "LineEnds",
  LineJunctions: "LineJunctions",
  Ridges: "Ridges",
  ConvexHull: "ConvexHull",
  ThinSE: "ThinSE",
  Skeleton: "Skeleton",
  Chebyshev: "Chebyshev",
  Manhattan: "Manhattan",
  Octagonal: "Octagonal",
  Euclidean: "Euclidean",
  UserDefined: "UserDefined"
};
var Ht = {
  Undefined: 0,
  Convolve: 1,
  Correlate: 2,
  Erode: 3,
  Dilate: 4,
  ErodeIntensity: 5,
  DilateIntensity: 6,
  IterativeDistance: 7,
  Open: 8,
  Close: 9,
  OpenIntensity: 10,
  CloseIntensity: 11,
  Smooth: 12,
  EdgeIn: 13,
  EdgeOut: 14,
  Edge: 15,
  TopHat: 16,
  BottomHat: 17,
  HitAndMiss: 18,
  Thinning: 19,
  Thicken: 20,
  Distance: 21,
  Voronoi: 22
};
var Ut = {
  Undefined: 0,
  Uniform: 1,
  Gaussian: 2,
  MultiplicativeGaussian: 3,
  Impulse: 4,
  Laplacian: 5,
  Poisson: 6,
  Random: 7
};
var Wt = {
  Undefined: 0,
  TopLeft: 1,
  TopRight: 2,
  BottomRight: 3,
  BottomLeft: 4,
  LeftTop: 5,
  RightTop: 6,
  RightBottom: 7,
  LeftBottom: 8
};
var Gt = {
  Undefined: 0,
  Point: 1,
  Replace: 2,
  Floodfill: 3,
  FillToBorder: 4,
  Reset: 5
};
var Kt = {
  Undefined: 0,
  Saturation: 1,
  Perceptual: 2,
  Absolute: 3,
  Relative: 4
};
var qt = {
  Undefined: 0,
  Left: 1,
  Center: 2,
  Right: 3
};
var Jt = {
  Undefined: 0,
  None: 1,
  Underline: 2,
  Overline: 3,
  LineThrough: 4
};
var Yt = {
  Undefined: 0,
  Background: 1,
  Dither: 2,
  Edge: 3,
  Mirror: 4,
  Random: 5,
  Tile: 6,
  Transparent: 7,
  Mask: 8,
  Black: 9,
  Gray: 10,
  White: 11,
  HorizontalTile: 12,
  VerticalTile: 13,
  HorizontalTileEdge: 14,
  VerticalTileEdge: 15,
  CheckerTile: 16
};
var Xt = /* @__PURE__ */ (function(e30) {
  return e30[e30.Disabled = -1] = "Disabled", e30[e30.Linear = 0] = "Linear", e30[e30.Vng = 1] = "Vng", e30[e30.Ppg = 2] = "Ppg", e30[e30.Ahd = 3] = "Ahd", e30[e30.DCB = 4] = "DCB", e30[e30.Dht = 11] = "Dht", e30[e30.ModifiedAhd = 12] = "ModifiedAhd", e30;
})({});
var Zt = /* @__PURE__ */ (function(e30) {
  return e30[e30.Raw = 0] = "Raw", e30[e30.SRGB = 1] = "SRGB", e30[e30.AdobeRGB = 2] = "AdobeRGB", e30[e30.WideGamutRGB = 3] = "WideGamutRGB", e30[e30.KodakProPhotoRGB = 4] = "KodakProPhotoRGB", e30[e30.XYZ = 5] = "XYZ", e30[e30.ACES = 6] = "ACES", e30;
})({});
var Qt = class extends a {
  constructor() {
    super(N.Dng);
    __publicField(this, "disableAutoBrightness");
    __publicField(this, "interpolationQuality");
    __publicField(this, "outputColor");
    __publicField(this, "useAutoWhitebalance");
    __publicField(this, "useCameraWhitebalance");
  }
  getDefines() {
    let e30 = [];
    return this.hasValue(this.interpolationQuality) && e30.push(this.createDefine("interpolation-quality", this.interpolationQuality)), this.hasValue(this.disableAutoBrightness) && e30.push(this.createDefine("no-auto-bright", this.disableAutoBrightness)), this.hasValue(this.outputColor) && e30.push(this.createDefine("output-color", this.outputColor)), this.hasValue(this.useCameraWhitebalance) && e30.push(this.createDefine("use-camera-wb", this.useCameraWhitebalance)), this.hasValue(this.useAutoWhitebalance) && e30.push(this.createDefine("use-auto-wb", this.useAutoWhitebalance)), e30;
  }
};
var $t = class e27 {
  constructor() {
    __publicField(this, "_colorSpace", _.Undefined);
    __publicField(this, "_compression", Mt.Undefined);
    __publicField(this, "_density", new _e(0, 0));
    __publicField(this, "_format", N.Unknown);
    __publicField(this, "_height", 0);
    __publicField(this, "_interlace", Bt.Undefined);
    __publicField(this, "_orientation", Wt.Undefined);
    __publicField(this, "_quality", 0);
    __publicField(this, "_width", 0);
  }
  get colorSpace() {
    return this._colorSpace;
  }
  get compression() {
    return this._compression;
  }
  get density() {
    return this._density;
  }
  get format() {
    return this._format;
  }
  get height() {
    return this._height;
  }
  get interlace() {
    return this._interlace;
  }
  get orientation() {
    return this._orientation;
  }
  get quality() {
    return this._quality;
  }
  get width() {
    return this._width;
  }
  read(e30, t3) {
    z._create((n2) => {
      n2.ping(e30, t3), this._colorSpace = n2.colorSpace, this._compression = n2.compression, this._density = n2.density, this._format = n2.format, this._height = n2.height, this._interlace = n2.interlace, this._orientation = n2.orientation, this._quality = n2.quality, this._width = n2.width;
    });
  }
  static create(t3, n2) {
    let r2 = new e27();
    return r2.read(t3, n2), r2;
  }
};
var en = class {
  static get area() {
    return U._api._ResourceLimits_Area_Get();
  }
  static set area(e30) {
    U._api._ResourceLimits_Area_Set(e30);
  }
  static get disk() {
    return U._api._ResourceLimits_Disk_Get();
  }
  static set disk(e30) {
    U._api._ResourceLimits_Disk_Set(e30);
  }
  static get height() {
    return U._api._ResourceLimits_Height_Get();
  }
  static set height(e30) {
    U._api._ResourceLimits_Height_Set(e30);
  }
  static get listLength() {
    return U._api._ResourceLimits_ListLength_Get();
  }
  static set listLength(e30) {
    U._api._ResourceLimits_ListLength_Set(e30);
  }
  static get maxMemoryRequest() {
    return U._api._ResourceLimits_MaxMemoryRequest_Get();
  }
  static set maxMemoryRequest(e30) {
    j.usePointer((t3) => {
      U._api._ResourceLimits_MaxMemoryRequest_Set(e30, t3);
    });
  }
  static get maxProfileSize() {
    return U._api._ResourceLimits_MaxProfileSize_Get();
  }
  static set maxProfileSize(e30) {
    j.usePointer((t3) => {
      U._api._ResourceLimits_MaxProfileSize_Set(e30, t3);
    });
  }
  static get memory() {
    return U._api._ResourceLimits_Memory_Get();
  }
  static set memory(e30) {
    U._api._ResourceLimits_Memory_Set(e30);
  }
  static get time() {
    return U._api._ResourceLimits_Time_Get();
  }
  static set time(e30) {
    U._api._ResourceLimits_Time_Set(e30);
  }
  static get width() {
    return U._api._ResourceLimits_Width_Get();
  }
  static set width(e30) {
    U._api._ResourceLimits_Width_Set(e30);
  }
};
var tn = class {
  constructor(e30) {
    __publicField(this, "complexOperator");
    __publicField(this, "signalToNoiseRatio");
    this.complexOperator = e30;
  }
  _setArtifacts(e30) {
    this.signalToNoiseRatio !== void 0 && e30.setArtifact("complex:snr", this.signalToNoiseRatio);
  }
};
var nn = class {
  constructor(e30) {
    __publicField(this, "method");
    __publicField(this, "bestFit", false);
    __publicField(this, "scale");
    __publicField(this, "viewport");
    this.method = e30;
  }
  _setArtifacts(e30) {
    this.scale !== void 0 && e30.setArtifact("distort:scale", this.scale.toString()), this.viewport !== void 0 && e30.setArtifact("distort:viewport", this.viewport.toString());
  }
};
var rn = class {
  constructor() {
    __publicField(this, "seedColors");
    __publicField(this, "numberColors", 0);
    __publicField(this, "maxIterations", 100);
    __publicField(this, "tolerance", 0.01);
  }
};
var an = class extends Ee {
  constructor(e30) {
    let t3 = U._api._MontageSettings_Create(), n2 = U._api._MontageSettings_Dispose;
    super(t3, n2), e30.backgroundColor !== void 0 && e30.backgroundColor._use((e31) => {
      U._api._MontageSettings_SetBackgroundColor(this._instance, e31);
    }), e30.borderColor !== void 0 && e30.borderColor._use((e31) => {
      U._api._MontageSettings_SetBorderColor(this._instance, e31);
    }), e30.borderWidth !== void 0 && U._api._MontageSettings_SetBorderWidth(this._instance, E(e30.borderWidth)), e30.fillColor !== void 0 && e30.fillColor._use((e31) => {
      U._api._MontageSettings_SetFillColor(this._instance, e31);
    }), e30.font !== void 0 && w(ot._getFontFileName(e30.font), (e31) => {
      U._api._MontageSettings_SetFont(this._instance, e31);
    }), e30.fontPointsize !== void 0 && U._api._MontageSettings_SetFontPointsize(this._instance, e30.fontPointsize), e30.frameGeometry !== void 0 && w(e30.frameGeometry.toString(), (e31) => {
      U._api._MontageSettings_SetFrameGeometry(this._instance, e31);
    }), e30.geometry !== void 0 && w(e30.geometry.toString(), (e31) => {
      U._api._MontageSettings_SetGeometry(this._instance, e31);
    }), e30.gravity !== void 0 && U._api._MontageSettings_SetGravity(this._instance, E(e30.gravity)), e30.shadow !== void 0 && U._api._MontageSettings_SetShadow(this._instance, b(e30.shadow)), e30.strokeColor !== void 0 && e30.strokeColor._use((e31) => {
      U._api._MontageSettings_SetStrokeColor(this._instance, e31);
    }), e30.textureFileName !== void 0 && w(e30.textureFileName, (e31) => {
      U._api._MontageSettings_SetTextureFileName(this._instance, e31);
    }), e30.tileGeometry !== void 0 && w(e30.tileGeometry.toString(), (e31) => {
      U._api._MontageSettings_SetTileGeometry(this._instance, e31);
    }), e30.title !== void 0 && w(e30.title, (e31) => {
      U._api._MontageSettings_SetTitle(this._instance, e31);
    });
  }
};
var on = class {
  constructor() {
    __publicField(this, "backgroundColor");
    __publicField(this, "borderColor");
    __publicField(this, "borderWidth");
    __publicField(this, "fillColor");
    __publicField(this, "font");
    __publicField(this, "fontPointsize");
    __publicField(this, "frameGeometry");
    __publicField(this, "geometry");
    __publicField(this, "gravity");
    __publicField(this, "label");
    __publicField(this, "shadow");
    __publicField(this, "strokeColor");
    __publicField(this, "textureFileName");
    __publicField(this, "tileGeometry");
    __publicField(this, "title");
    __publicField(this, "transparentColor");
  }
  _use(e30) {
    let t3 = new an(this);
    return A._disposeAfterExecution(t3, e30);
  }
};
var sn = class {
  constructor(e30, t3, n2) {
    __publicField(this, "channels", g.Composite);
    __publicField(this, "convolveBias");
    __publicField(this, "convolveScale");
    __publicField(this, "iterations", 1);
    __publicField(this, "kernel");
    __publicField(this, "method");
    this.method = e30, this.kernel = t3, n2 !== void 0 && (this.kernel += `:${n2}`);
  }
};
var cn = class e28 extends Se {
  constructor(t3, n2) {
    super(e28.validateOrder(t3), n2);
  }
  static validateOrder(e30) {
    if (e30 % 2 == 0) throw new y("order must be an odd number");
    return e30;
  }
};
var ln = class e29 extends Se {
  constructor(t3, n2) {
    super(e29.validateOrder(t3), n2);
  }
  static validateOrder(e30) {
    if (!Number.isInteger(e30) || e30 < 1 || e30 > 6) throw new y("invalid order specified, range 1-6");
    return e30;
  }
};
var un = class {
  constructor(e30, t3 = 0) {
    __publicField(this, "minimum");
    __publicField(this, "maximum");
    this.minimum = e30, this.maximum = t3;
  }
  toString() {
    return this.maximum === 0 ? this.minimum.toString() : `${this.minimum}-${this.maximum}`;
  }
};
export {
  m as AlphaAction,
  q as AutoThresholdMethod,
  We as ChannelPerceptualHash,
  Xe as ChannelStatistics,
  g as Channels,
  ee as ChromaticityInfo,
  J as ClassType,
  ae as ColorProfile,
  _ as ColorSpace,
  te as ColorSpaceNames,
  oe as ColorTransformMode,
  jt as ColorType,
  se as CompareResult,
  ce as CompareSettings,
  Y as ComplexOperator,
  tn as ComplexSettings,
  le as CompositeOperator,
  Mt as CompressionMethod,
  t as ConfigurationFile,
  r as ConfigurationFiles,
  O as ConnectedComponent,
  ge as ConnectedComponentsSettings,
  cn as ConvolveMatrix,
  a as DefinesCreator,
  _e as Density,
  k as DensityUnit,
  Nt as DistortMethod,
  nn as DistortSettings,
  Le as DitherMethod,
  Xt as DngInterpolation,
  Zt as DngOutputColor,
  Qt as DngReadDefines,
  Se as DoubleMatrix,
  o as DrawableAffine,
  s as DrawableBorderColor,
  c as DrawableColor,
  l as DrawableFillColor,
  u as DrawableFillOpacity,
  d as DrawableFillRule,
  st as DrawableFont,
  f as DrawableFontPointSize,
  ct as DrawableGravity,
  lt as DrawableLine,
  ut as DrawablePath,
  dt as DrawablePoint,
  ft as DrawableRectangle,
  pt as DrawableRoundRectangle,
  mt as DrawableStrokeColor,
  ht as DrawableStrokeDashArray,
  gt as DrawableStrokeDashOffset,
  _t as DrawableStrokeWidth,
  Tt as DrawableText,
  vt as DrawableTextAlignment,
  yt as DrawableTextAntiAlias,
  bt as DrawableTextDecoration,
  xt as DrawableTextInterlineSpacing,
  St as DrawableTextInterwordSpacing,
  Ct as DrawableTextKerning,
  wt as DrawableTextUnderColor,
  K as Drawables,
  Oe as DrawingWand,
  Pt as Endian,
  Ft as ErrorMetric,
  It as EvaluateFunction,
  Lt as EvaluateOperator,
  P as FillRule,
  Rt as FilterType,
  zt as GifDisposeMethod,
  M as Gravity,
  U as ImageMagick,
  ie as ImageProfile,
  Bt as Interlace,
  Vt as Kernel,
  rn as KmeansSettings,
  p as LogEvent,
  W as LogEventTypes,
  ot as Magick,
  T as MagickColor,
  ln as MagickColorMatrix,
  Et as MagickColors,
  i as MagickDefine,
  y as MagickError,
  je as MagickErrorInfo,
  ue as MagickErrorSeverity,
  N as MagickFormat,
  at as MagickFormatInfo,
  D as MagickGeometry,
  z as MagickImage,
  Be as MagickImageCollection,
  $t as MagickImageInfo,
  Ie as MagickReadSettings,
  Fe as MagickSettings,
  on as MontageSettings,
  Ht as MorphologyMethod,
  sn as MorphologySettings,
  Ee as NativeInstance,
  Ut as NoiseType,
  He as OffsetInfo,
  Wt as Orientation,
  Gt as PaintMethod,
  Dt as PathLineToAbs,
  Ot as PathLineToRel,
  kt as PathMoveToAbs,
  At as PathMoveToRel,
  G as Paths,
  L as Percentage,
  Ge as PerceptualHash,
  h as PixelChannel,
  Ke as PixelCollection,
  qe as PixelIntensityMethod,
  Je as PixelInterpolateMethod,
  he as Point,
  Ye as PrimaryInfo,
  rt as ProgressEvent,
  Re as QuantizeSettings,
  de as Quantum,
  Kt as RenderingIntent,
  en as ResourceLimits,
  Qe as StatisticType,
  Ze as Statistics,
  qt as TextAlignment,
  Jt as TextDecoration,
  un as Threshold,
  De as TypeMetric,
  Yt as VirtualPixelMethod,
  $e as WarningEvent,
  ke as _getGravityEdges,
  Ae as _getGravityName,
  e as _isByteArray,
  tt as initializeImageMagick,
  nt as initializeImageMagickx64
};
