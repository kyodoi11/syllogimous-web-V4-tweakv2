"use strict";
(self["webpackChunkmulti_layout"] = self["webpackChunkmulti_layout"] || []).push([[456],{

/***/ 883:
/*!**************************************************************************************!*\
  !*** ./src/app/syllogimous/components/card/card-dropdown/card-dropdown.component.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CardDropdownComponent": () => (/* binding */ CardDropdownComponent)
/* harmony export */ });
/* harmony import */ var C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 5861);
/* harmony import */ var src_app_syllogimous_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/syllogimous/constants/local-storage.constants */ 6376);
/* harmony import */ var src_app_syllogimous_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/syllogimous/constants/syllogimous.constants */ 9182);
/* harmony import */ var src_app_utils_file__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/utils/file */ 2875);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/syllogimous/services/syllogimous.service */ 3943);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 6895);









function CardDropdownComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 15)(1, "h4", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, "Are you sure?");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_ng_template_0_Template_button_click_3_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r7);
      const modal_r5 = restoredCtx.$implicit;
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](modal_r5.dismiss());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, " All your progresses will be deleted.");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](6, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](7, "Are you sure you want to proceed with the reset? ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "div", 19)(9, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_ng_template_0_Template_button_click_9_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r7);
      const modal_r5 = restoredCtx.$implicit;
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](modal_r5.dismiss());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](10, "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](11, "button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_ng_template_0_Template_button_click_11_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r7);
      const modal_r5 = restoredCtx.$implicit;
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](modal_r5.close());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](12, "Continue");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
}
function CardDropdownComponent_ng_container_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "i", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, " Lightmode ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
}
function CardDropdownComponent_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "i", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " Darkmode ");
  }
}
class CardDropdownComponent {
  constructor(sylSrv, router, modalService) {
    this.sylSrv = sylSrv;
    this.router = router;
    this.modalService = modalService;
    this.EnumScreens = src_app_syllogimous_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_2__.EnumScreens;
  }
  ngAfterViewInit() {
    this.toggleDarkmode(true);
  }
  resetGame(content) {
    var _this = this;
    return (0,C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.modalService.open(content, {
        centered: true
      }).result;
      for (const lsProp of src_app_syllogimous_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_PROPS) {
        localStorage.removeItem(lsProp);
      }
      location.reload();
    })();
  }
  toggleDarkmode(initial = false) {
    if (!initial) {
      localStorage.setItem("darkmode", JSON.stringify(!this.getDarkmode()));
    }
    if (this.getDarkmode()) {
      document.querySelector("html")?.setAttribute("darkmode", "");
    } else {
      document.querySelector("html")?.removeAttribute("darkmode");
    }
  }
  getDarkmode() {
    return JSON.parse(localStorage.getItem("darkmode") || "false");
  }
  isSafari() {
    return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  }
  createFileInput() {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".json";
    fileInput.style.display = "none";
    return fileInput;
  }
  import() {
    var _this2 = this;
    return (0,C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let importJson = null;
      if (_this2.isSafari()) {
        importJson = prompt("Paste your JSON here");
        if (!importJson || typeof importJson !== "string") {
          return alert("Invalid/missing JSON file");
        }
      } else {
        importJson = yield new Promise(resolve => {
          const fileInput = _this2.createFileInput();
          fileInput.onchange = /*#__PURE__*/function () {
            var _ref = (0,C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (evt) {
              const file = evt.target.files[0];
              if (!file) {
                return alert("No JSON file selected");
              }
              resolve(yield new Promise(resolve => {
                const reader = new FileReader();
                reader.onload = e => {
                  const importJson = e.target?.result;
                  if (!importJson || typeof importJson !== "string") {
                    return alert("Invalid JSON file");
                  }
                  resolve(importJson);
                };
                reader.readAsText(file);
              }));
            });
            return function (_x) {
              return _ref.apply(this, arguments);
            };
          }();
          fileInput.click();
        });
      }
      if (!importJson || typeof importJson !== "string") {
        return alert("Invalid JSON file");
      }
      const confirmation = confirm("Importing will overwrite all existing settings. Are you sure?");
      if (!confirmation) {
        return;
      }
      const data = JSON.parse(importJson);
      for (const [key, value] of Object.entries(data)) {
        localStorage.setItem(key, value);
      }
      setTimeout(() => {
        alert("Import completed successfully!");
        window.location.reload();
      }, 400);
    })();
  }
  export() {
    const exportJson = {};
    for (const lsProp of src_app_syllogimous_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_PROPS) {
      const propVal = localStorage.getItem(lsProp);
      if (propVal) {
        exportJson[lsProp] = propVal;
      }
    }
    (0,src_app_utils_file__WEBPACK_IMPORTED_MODULE_3__.downloadFile)(new Blob([JSON.stringify(exportJson)], {
      type: "text/plain"
    }), `syllogimous-export_${new Date().toLocaleDateString("sv")}.json`);
    setTimeout(() => alert("Export completed successfully!"), 400);
  }
  static {
    this.ɵfac = function CardDropdownComponent_Factory(t) {
      return new (t || CardDropdownComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_4__.SyllogimousService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__.NgbModal));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
      type: CardDropdownComponent,
      selectors: [["app-card-dropdown"]],
      decls: 49,
      vars: 4,
      consts: [["content", ""], ["ngbDropdown", "", "container", "body"], ["ngbDropdownToggle", "", 1, "btn"], ["ngbDropdownMenu", ""], [1, "text-muted", "ms-3"], ["ngbDropdownItem", "", 3, "click"], ["ngbDropdownItem", "", 3, "disabled", "click"], [1, "bi", "bi-arrow-repeat"], [1, "dropdown-divider"], [1, "bi", "bi-upload"], [1, "bi", "bi-download"], [4, "ngIf", "ngIfElse"], ["darkmode", ""], [1, "bi", "bi-trash3"], ["ngbDropdownItem", "", "href", "https://www.linkedin.com/in/f3d3r1c07r0774/", "target", "_blank"], [1, "modal-header"], ["id", "modal-basic-title", 1, "modal-title"], ["aria-label", "Close", 1, "btn-close", 3, "click"], [1, "modal-body"], [1, "modal-footer"], [1, "btn", "btn-outline-secondary", 3, "click"], [1, "btn", "btn-danger", 3, "click"], [1, "bi", "bi-sun"], [1, "bi", "bi-moon"]],
      template: function CardDropdownComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](0, CardDropdownComponent_ng_template_0_Template, 13, 0, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "div")(3, "div", 1)(4, "button", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, "More");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "div", 3)(7, "small", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](8, "Pages");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_9_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Start]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](10, "Start");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](11, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_11_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Intro]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](12, "Intro");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_13_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Stats]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](14, "Stats");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](15, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_15_listener() {
            return ctx.router.navigate([ctx.EnumScreens.History]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](16, "History");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](17, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_17_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Settings]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](18, "Settings");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](19, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_19_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Tutorials]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](20, "Tutorials");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](21, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_21_listener() {
            return ctx.router.navigate([ctx.EnumScreens.PlaygroundMode]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](22, "Playground");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](23, "button", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_23_listener() {
            return ctx.sylSrv.playReviewMode();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](24, "i", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](25);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](26, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](27, "small", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](28, "Functions");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](29, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_29_listener() {
            return ctx.import();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](30, "i", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](31, " Import ");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](32, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_32_listener() {
            return ctx.export();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](33, "i", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](34, " Export");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](35, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_35_listener() {
            return ctx.toggleDarkmode();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](36, CardDropdownComponent_ng_container_36_Template, 3, 0, "ng-container", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](37, CardDropdownComponent_ng_template_37_Template, 2, 0, "ng-template", null, 12, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](39, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_39_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r10);
            const _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx.resetGame(_r0));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](40, "i", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](41, " Reset Game");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](42, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](43, "small", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](44, "Links");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](45, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function CardDropdownComponent_Template_button_click_45_listener() {
            return ctx.router.navigate([ctx.EnumScreens.OtherGames]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](46, "Other Games");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](47, "a", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](48, "About the Author");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](38);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](23);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", !ctx.sylSrv.getReviewQueueCount());
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" Review mistakes (", ctx.sylSrv.getReviewQueueCount(), ")");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.getDarkmode())("ngIfElse", _r3);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_8__.NgIf, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__.NgbDropdown, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__.NgbDropdownToggle, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__.NgbDropdownMenu, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__.NgbDropdownItem]
    });
  }
}

/***/ }),

/***/ 8640:
/*!***************************************************************!*\
  !*** ./src/app/syllogimous/components/card/card.component.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CardComponent": () => (/* binding */ CardComponent)
/* harmony export */ });
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);
/* harmony import */ var _card_dropdown_card_dropdown_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./card-dropdown/card-dropdown.component */ 883);






function CardComponent_ng_template_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 12)(1, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const tier_r3 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("current-tier-row", tier_r3 === ctx_r2.sylSrv.tier);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("background-color", ctx_r2.TIER_COLORS[tier_r3].bgColor)("color", ctx_r2.TIER_COLORS[tier_r3].textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](tier_r3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r2.getTierRangeLabel(tier_r3));
  }
}
function CardComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, CardComponent_ng_template_7_div_1_Template, 5, 8, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r1.tiers);
  }
}
const _c0 = [[["", "body", ""]], [["", "footer", ""]]];
const _c1 = ["[body]", "[footer]"];
class CardComponent {
  constructor(sylSrv) {
    this.sylSrv = sylSrv;
    this.TIER_COLORS = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.TIER_COLORS;
    this.TIER_SCORE_RANGES = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.TIER_SCORE_RANGES;
    this.tiers = Object.values(_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumTiers);
    this.Infinity = Infinity;
  }
  getTierRangeLabel(tier) {
    const index = this.tiers.indexOf(tier);
    const range = this.TIER_SCORE_RANGES[tier];
    const nextTier = this.tiers[index + 1];
    if (range.minScore === -Infinity) {
      return `below ${this.TIER_SCORE_RANGES[nextTier].minScore} pts`;
    }
    if (!nextTier) {
      return `${range.minScore}+ pts`;
    }
    return `${range.minScore}–${this.TIER_SCORE_RANGES[nextTier].minScore} pts`;
  }
  static {
    this.ɵfac = function CardComponent_Factory(t) {
      return new (t || CardComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__.SyllogimousService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: CardComponent,
      selectors: [["app-card"]],
      ngContentSelectors: _c1,
      decls: 17,
      vars: 8,
      consts: [[1, "playcard", "card"], [1, "playcard-header", "card-header"], [1, "playcard-toolbar"], ["tooltipClass", "tier-system-tooltip", "container", "body", "placement", "bottom", "triggers", "click", 1, "tier-badge", "badge", "clickable", "fs-6", 3, "ngbTooltip", "autoClose"], [1, "bi", "bi-info-circle"], ["tierTooltip", ""], [1, "text-muted", "ms-2"], [1, "card-body", "p-0", "overflow-hidden", "position-relative"], [1, "playcard-body"], [1, "playcard-footer", "card-footer"], ["aria-label", "Complete rank system", 1, "tier-tooltip-list", "text-start"], ["class", "tier-tooltip-item", 3, "current-tier-row", 4, "ngFor", "ngForOf"], [1, "tier-tooltip-item"], [1, "badge", "tier-tooltip-badge"]],
      template: function CardComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵprojectionDef"](_c0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div")(4, "span", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](6, "i", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](7, CardComponent_ng_template_7_Template, 2, 1, "ng-template", null, 5, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](11, "app-card-dropdown");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "div", 7)(13, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵprojection"](14);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵprojection"](16, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          const _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵreference"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("background-color", ctx.TIER_COLORS[ctx.sylSrv.tier].bgColor)("color", ctx.TIER_COLORS[ctx.sylSrv.tier].textColor);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngbTooltip", _r0)("autoClose", "outside");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx.sylSrv.tier, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", ctx.sylSrv.score, " pts");
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__.NgbTooltip, _card_dropdown_card_dropdown_component__WEBPACK_IMPORTED_MODULE_2__.CardDropdownComponent],
      styles: ["[_nghost-%COMP%]     .playcard-header {\n  border-bottom: 1px solid rgba(var(--app-gray_1000), 1);\n  background: rgba(0, 0, 0, 0);\n}\n[_nghost-%COMP%]     .playcard-footer {\n  border-top: 1px solid rgba(var(--app-gray_1000), 1);\n  background: rgba(0, 0, 0, 0);\n}\n[_nghost-%COMP%]     .playcard-header:empty, [_nghost-%COMP%]     .playcard-footer:empty {\n  padding: 0;\n}\n[_nghost-%COMP%]     .playcard-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n[_nghost-%COMP%]     .subject {\n  font-weight: 700;\n}\n[_nghost-%COMP%]     .is-negated {\n  color: #800000;\n  font-style: italic;\n}\n[_nghost-%COMP%]     .tier-badge {\n  border: 1px solid;\n}\n[_nghost-%COMP%]     .tier-system-tooltip .tooltip-inner {\n  width: max-content;\n  max-width: calc(100vw - 1rem);\n  padding: 0.7rem;\n}\n[_nghost-%COMP%]     .tier-tooltip-list {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(12rem, 1fr));\n  gap: 0.3rem 0.75rem;\n  max-height: min(72vh, 34rem);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n[_nghost-%COMP%]     .tier-tooltip-item {\n  display: grid;\n  grid-template-columns: 7.3rem 1fr;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.15rem;\n  white-space: nowrap;\n  border-radius: 0.35rem;\n}\n[_nghost-%COMP%]     .tier-tooltip-item.current-tier-row {\n  outline: 2px solid #fff;\n  background: rgba(255, 255, 255, 0.14);\n}\n[_nghost-%COMP%]     .tier-tooltip-badge {\n  width: 7.3rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.great-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: end;\n  justify-content: space-evenly;\n  bottom: 100%;\n  font-size: 3.25rem;\n  line-height: 1;\n  text-transform: uppercase;\n  font-weight: 900;\n  color: rgba(0, 0, 0, 0.5);\n}\n\n.great-title-version[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  text-transform: lowercase;\n  margin-bottom: 0.25rem;\n}\n\n.playcard[_ngcontent-%COMP%] {\n  width: min(38rem, 100vw);\n  height: min(42rem, 100svh);\n  background-color: rgba(var(--app-gray_0), 1);\n  overflow: hidden;\n}\n\n.playcard-body[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  place-items: center;\n  height: 100%;\n  overflow: auto;\n  padding: 1rem;\n  background-image: linear-gradient(62deg, rgba(142, 197, 252, 0.25) 0%, rgba(224, 195, 252, 0.25) 100%);\n}\n\n@media (max-width: 768px) {\n  .great-title[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .playcard[_ngcontent-%COMP%] {\n    width: 100vw;\n    height: 100svh;\n    border-radius: 0;\n    box-shadow: none;\n    margin: 0;\n    border: 0;\n  }\n}\n@media (max-width: 520px) {\n  [_nghost-%COMP%]     .tier-tooltip-list {\n    grid-template-columns: minmax(12rem, 1fr);\n  }\n}"]
    });
  }
}

/***/ }),

/***/ 8487:
/*!*******************************************************************************************!*\
  !*** ./src/app/syllogimous/components/modal-level-change/modal-level-change.component.ts ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ModalLevelChangeComponent": () => (/* binding */ ModalLevelChangeComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 6895);



function ModalLevelChangeComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "div", 1);
  }
  if (rf & 2) {
    const content_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("innerHTML", content_r1, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeHtml"]);
  }
}
class ModalLevelChangeComponent {
  constructor(activeModal) {
    this.activeModal = activeModal;
    this.contents = [];
  }
  ngOnInit() {
    if (this.content) {
      this.contents = this.content.split("\n");
    }
  }
  static {
    this.ɵfac = function ModalLevelChangeComponent_Factory(t) {
      return new (t || ModalLevelChangeComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_1__.NgbActiveModal));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ModalLevelChangeComponent,
      selectors: [["app-modal-level-change"]],
      inputs: {
        title: "title",
        content: "content"
      },
      decls: 6,
      vars: 2,
      consts: [[1, "modal-body", "p-5", "text-center"], [3, "innerHTML"], [1, "my-4", 2, "font-size", "1.15rem"], [3, "innerHTML", 4, "ngFor", "ngForOf"], [1, "btn", "btn-primary", 3, "click"]],
      template: function ModalLevelChangeComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "h4", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](3, ModalLevelChangeComponent_div_3_Template, 1, 1, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "button", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ModalLevelChangeComponent_Template_button_click_4_listener() {
            return ctx.activeModal.close("Ok click");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Got It!");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("innerHTML", ctx.title, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeHtml"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.contents);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgForOf]
    });
  }
}

/***/ }),

/***/ 170:
/*!*******************************************************************************************************!*\
  !*** ./src/app/syllogimous/components/progress-and-performance/progress-and-performance.component.ts ***!
  \*******************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DailyProgressComponent": () => (/* binding */ DailyProgressComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/progress-and-performance.service */ 2740);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);





function DailyProgressComponent_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 2)(2, "div", 3)(3, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, "Weekly time goal");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵstyleProp"]("width", ctx_r0.weeklyProgressPercentage + "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("progress-2", ctx_r0.weeklyProgressPercentage > 10)("progress-3", ctx_r0.weeklyProgressPercentage > 20)("progress-4", ctx_r0.weeklyProgressPercentage > 30)("progress-5", ctx_r0.weeklyProgressPercentage > 40)("progress-6", ctx_r0.weeklyProgressPercentage > 50)("progress-7", ctx_r0.weeklyProgressPercentage > 60)("progress-8", ctx_r0.weeklyProgressPercentage > 70)("progress-9", ctx_r0.weeklyProgressPercentage > 80)("progress-10", ctx_r0.weeklyProgressPercentage > 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", ctx_r0.weeklyProgressPercentage, " %");
  }
}
function DailyProgressComponent_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 7)(2, "div", 8)(3, "span", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 10)(6, "span", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "div", 11)(9, "span", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵstyleProp"]("width", ctx_r1.trainingUnitPercentage.percentageRight + "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r1.trainingUnitPercentage.right, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵstyleProp"]("width", ctx_r1.trainingUnitPercentage.percentageTimeout + "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r1.trainingUnitPercentage.timeout, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵstyleProp"]("width", ctx_r1.trainingUnitPercentage.percentageWrong + "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r1.trainingUnitPercentage.wrong, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.sylSrv.question.type);
  }
}
class DailyProgressComponent {
  constructor(sylSrv, progressAndPerformanceService) {
    this.sylSrv = sylSrv;
    this.progressAndPerformanceService = progressAndPerformanceService;
    this.feedbackPage = false;
    this.playgroundMode = false;
    this.debug = false;
    this.dailyProgressPercentage = 0;
    this.weeklyProgressPercentage = 0;
    this.trainingUnitPercentage = {
      right: 0,
      timeout: 0,
      wrong: 0,
      percentageRight: 0,
      percentageTimeout: 0,
      percentageWrong: 0
    };
    const today = progressAndPerformanceService.getToday();
    this.dailyProgressPercentage = progressAndPerformanceService.calcDailyProgress(today);
    this.weeklyProgressPercentage = progressAndPerformanceService.calcWeeklyProgress(today);
    this.trainingUnitPercentage = progressAndPerformanceService.calcTrainingUnitPercentages(sylSrv.question.type);
  }
  static {
    this.ɵfac = function DailyProgressComponent_Factory(t) {
      return new (t || DailyProgressComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_0__.SyllogimousService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__.ProgressAndPerformanceService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: DailyProgressComponent,
      selectors: [["app-progress-and-performance"]],
      inputs: {
        feedbackPage: "feedbackPage",
        playgroundMode: "playgroundMode",
        debug: "debug"
      },
      decls: 11,
      vars: 23,
      consts: [[1, "progressbars-wrap"], [1, "progressbars"], [1, "progress", "progressbar"], [1, "progress-bar", "progress-1", "position-relative", "overflow-visible"], [1, "me-2"], [1, "progress-label"], [4, "ngIf"], [1, "progress", "progressbar", "partials"], ["ngbTooltip", "This section represents the percentage of questions you have answered correctly for this question type over the last 10 questions of the same type.", "container", "body", 1, "progress-bar", "text-center"], [1, "px-2"], ["ngbTooltip", "This section shows the percentage of questions that timed out before you could answer for this question type over the last 10 questions of the same type.", "container", "body", 1, "progress-bar", "text-center"], ["ngbTooltip", "This section indicates the percentage of questions you answered incorrectly for this question type over the last 10 questions of the same type.", "container", "body", 1, "progress-bar", "text-center", "position-relative", "overflow-visible"]],
      template: function DailyProgressComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 2)(4, "div", 3)(5, "span", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, "Daily time goal");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, DailyProgressComponent_ng_container_9_Template, 7, 21, "ng-container", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, DailyProgressComponent_ng_container_10_Template, 13, 10, "ng-container", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵstyleProp"]("width", ctx.dailyProgressPercentage + "%");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("progress-2", ctx.dailyProgressPercentage > 10)("progress-3", ctx.dailyProgressPercentage > 20)("progress-4", ctx.dailyProgressPercentage > 30)("progress-5", ctx.dailyProgressPercentage > 40)("progress-6", ctx.dailyProgressPercentage > 50)("progress-7", ctx.dailyProgressPercentage > 60)("progress-8", ctx.dailyProgressPercentage > 70)("progress-9", ctx.dailyProgressPercentage > 80)("progress-10", ctx.dailyProgressPercentage > 90);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", ctx.dailyProgressPercentage, " %");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.feedbackPage);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.playgroundMode && ctx.feedbackPage && ctx.debug);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbTooltip],
      styles: ["[_nghost-%COMP%]     .progressbar .progress-bar {\n  text-align: right;\n}\n\n.progressbars-wrap[_ngcontent-%COMP%] {\n  padding: 8px;\n  position: absolute;\n  width: 100%;\n  left: 0;\n  top: 0;\n  z-index: 1;\n}\n\n.progressbars[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.5rem;\n}\n\n.progressbar[_ngcontent-%COMP%] {\n  height: 1.25rem;\n}\n\n.progressbar[_ngcontent-%COMP%]:not(:last-child) {\n  border-bottom: 1px solid !important;\n}\n\n.progress-1[_ngcontent-%COMP%] {\n  background-color: #E74C3C;\n}\n\n.progress-2[_ngcontent-%COMP%] {\n  background-color: #E67E22;\n}\n\n.progress-3[_ngcontent-%COMP%] {\n  background-color: #F39C12;\n}\n\n.progress-4[_ngcontent-%COMP%] {\n  background-color: #F1C40F;\n}\n\n.progress-5[_ngcontent-%COMP%] {\n  background-color: #D4AC0D;\n}\n\n.progress-6[_ngcontent-%COMP%] {\n  background-color: #A3CB38;\n}\n\n.progress-7[_ngcontent-%COMP%] {\n  background-color: #82E0AA;\n}\n\n.progress-8[_ngcontent-%COMP%] {\n  background-color: #58D68D;\n}\n\n.progress-9[_ngcontent-%COMP%] {\n  background-color: #2ECC71;\n}\n\n.progress-10[_ngcontent-%COMP%] {\n  background-color: #27AE60;\n}\n\n.progress-label[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 100%;\n  padding-left: 4px;\n  color: rgba(var(--app-gray_1000), 1);\n}\n\n.progressbar.partials[_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:nth-child(1) {\n  background-color: #34A853 !important;\n  color: #F1FFF3;\n}\n.progressbar.partials[_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:nth-child(2) {\n  background-color: #8A8A8A !important;\n  color: #F9F9F9;\n}\n.progressbar.partials[_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:nth-child(3) {\n  background-color: #B8535E !important;\n  color: #FFEFF0;\n}"]
    });
  }
}

/***/ }),

/***/ 6376:
/*!******************************************************************!*\
  !*** ./src/app/syllogimous/constants/local-storage.constants.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LS_ACTIVE_TRAINING_SESSION": () => (/* binding */ LS_ACTIVE_TRAINING_SESSION),
/* harmony export */   "LS_DAILY_GOAL": () => (/* binding */ LS_DAILY_GOAL),
/* harmony export */   "LS_DAILY_PROGRESS": () => (/* binding */ LS_DAILY_PROGRESS),
/* harmony export */   "LS_DONT_SHOW": () => (/* binding */ LS_DONT_SHOW),
/* harmony export */   "LS_FIXED_TIMER_SECONDS": () => (/* binding */ LS_FIXED_TIMER_SECONDS),
/* harmony export */   "LS_GAME_MODE": () => (/* binding */ LS_GAME_MODE),
/* harmony export */   "LS_HISTORY": () => (/* binding */ LS_HISTORY),
/* harmony export */   "LS_PG_SETTINGS": () => (/* binding */ LS_PG_SETTINGS),
/* harmony export */   "LS_PREMISES_DOWN_THRESHOLD": () => (/* binding */ LS_PREMISES_DOWN_THRESHOLD),
/* harmony export */   "LS_PREMISES_UP_THRESHOLD": () => (/* binding */ LS_PREMISES_UP_THRESHOLD),
/* harmony export */   "LS_PROPS": () => (/* binding */ LS_PROPS),
/* harmony export */   "LS_REVIEW_QUEUE": () => (/* binding */ LS_REVIEW_QUEUE),
/* harmony export */   "LS_REVIEW_STATS": () => (/* binding */ LS_REVIEW_STATS),
/* harmony export */   "LS_SCORE": () => (/* binding */ LS_SCORE),
/* harmony export */   "LS_TIMER": () => (/* binding */ LS_TIMER),
/* harmony export */   "LS_TRAINING_PREFERENCES": () => (/* binding */ LS_TRAINING_PREFERENCES),
/* harmony export */   "LS_TRAINING_UNIT": () => (/* binding */ LS_TRAINING_UNIT),
/* harmony export */   "LS_TRAINING_UNIT_LENGTH": () => (/* binding */ LS_TRAINING_UNIT_LENGTH),
/* harmony export */   "LS_WEEKLY_GOAL": () => (/* binding */ LS_WEEKLY_GOAL)
/* harmony export */ });
/* harmony import */ var _question_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./question.constants */ 6189);
/* harmony import */ var _syllogimous_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./syllogimous.constants */ 9182);


const LS_DONT_SHOW = "SYL_DONT_SHOW:";
const LS_HISTORY = "SYL_HISTORY";
const LS_TIMER = "SYL_TIMER_TYPE";
const LS_GAME_MODE = "SYL_GAME_MODE";
const LS_DAILY_PROGRESS = "SYL_DAILY_PROGRESS";
const LS_PG_SETTINGS = "SYL_PG_SETTINGSv1";
const LS_DAILY_GOAL = "SYL_DAILY_GOAL";
const LS_WEEKLY_GOAL = "SYL_WEEKLY_GOAL";
const LS_TRAINING_UNIT = "SYL_TRAINING_UNIT:";
const LS_TRAINING_UNIT_LENGTH = "SYL_TRAINING_UNIT_LENGTH";
const LS_PREMISES_UP_THRESHOLD = "SYL_PREMISES_UP_THRESHOLD";
const LS_PREMISES_DOWN_THRESHOLD = "SYL_PREMISES_DOWN_THRESHOLD";
const LS_SCORE = "SYL_SCORE";
const LS_REVIEW_QUEUE = "SYL_REVIEW_QUEUE_V1";
const LS_REVIEW_STATS = "SYL_REVIEW_STATS_V1";
const LS_TRAINING_PREFERENCES = "SYL_TRAINING_PREFERENCES_V2";
const LS_ACTIVE_TRAINING_SESSION = "SYL_ACTIVE_TRAINING_SESSION_V2";
const LS_FIXED_TIMER_SECONDS = "SYL_FIXED_TIMER_SECONDS";
const LS_PROPS = [LS_HISTORY, LS_TIMER, LS_GAME_MODE, LS_DAILY_PROGRESS, LS_PG_SETTINGS, LS_DAILY_GOAL, LS_WEEKLY_GOAL, LS_TRAINING_UNIT_LENGTH, LS_PREMISES_UP_THRESHOLD, LS_PREMISES_DOWN_THRESHOLD, LS_SCORE, LS_REVIEW_QUEUE, LS_REVIEW_STATS, LS_TRAINING_PREFERENCES, LS_ACTIVE_TRAINING_SESSION, LS_FIXED_TIMER_SECONDS];
for (const screen of Object.values(_syllogimous_constants__WEBPACK_IMPORTED_MODULE_1__.EnumScreens)) {
  LS_PROPS.push(LS_DONT_SHOW + screen);
}
for (const type of Object.values(_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType)) {
  LS_PROPS.push(LS_DONT_SHOW + type);
  LS_PROPS.push(LS_TRAINING_UNIT + type);
}

/***/ }),

/***/ 6189:
/*!*************************************************************!*\
  !*** ./src/app/syllogimous/constants/question.constants.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EnumArrangements": () => (/* binding */ EnumArrangements),
/* harmony export */   "EnumQuestionType": () => (/* binding */ EnumQuestionType),
/* harmony export */   "FORMS": () => (/* binding */ FORMS),
/* harmony export */   "NOUNS": () => (/* binding */ NOUNS),
/* harmony export */   "NUMBER_WORDS": () => (/* binding */ NUMBER_WORDS),
/* harmony export */   "STRINGS": () => (/* binding */ STRINGS),
/* harmony export */   "VALID_RULES": () => (/* binding */ VALID_RULES)
/* harmony export */ });
var EnumQuestionType;
(function (EnumQuestionType) {
  EnumQuestionType["Distinction"] = "Distinction";
  EnumQuestionType["ComparisonNumerical"] = "Comparison Numerical";
  EnumQuestionType["ComparisonChronological"] = "Comparison Chronological";
  EnumQuestionType["Syllogism"] = "Syllogism";
  EnumQuestionType["Direction"] = "Direction";
  EnumQuestionType["Direction3DSpatial"] = "Direction3D Spatial";
  EnumQuestionType["Direction3DTemporal"] = "Direction3D Temporal";
  EnumQuestionType["LinearArrangement"] = "Linear Arrangement";
  EnumQuestionType["CircularArrangement"] = "Circular Arrangement";
  EnumQuestionType["GraphMatching"] = "Graph Matching";
  EnumQuestionType["Analogy"] = "Analogy";
  EnumQuestionType["Binary"] = "Binary";
  EnumQuestionType["PropositionalLogic"] = "Propositional Logic";
  EnumQuestionType["TruthTables"] = "Truth Tables";
  EnumQuestionType["ArgumentValidity"] = "Argument Validity";
  EnumQuestionType["PredicateLogic"] = "Predicate Logic";
  EnumQuestionType["ConstraintSatisfaction"] = "Constraint Satisfaction";
  EnumQuestionType["SetLogic"] = "Set Logic";
  EnumQuestionType["RelationProperties"] = "Relation Properties";
  EnumQuestionType["ModalLogic"] = "Modal Logic";
  EnumQuestionType["EpistemicLogic"] = "Epistemic Logic";
  EnumQuestionType["CounterfactualLogic"] = "Counterfactual Logic";
  EnumQuestionType["InconsistencyDetection"] = "Inconsistency Detection";
  EnumQuestionType["CodeBreaking"] = "Logical Code Breaking";
  EnumQuestionType["StateMachines"] = "State Machines";
  EnumQuestionType["LogicalPlanning"] = "Logical Planning";
  EnumQuestionType["TruthTellers"] = "Truth Tellers and Liars";
  EnumQuestionType["Counterexamples"] = "Counterexamples";
})(EnumQuestionType || (EnumQuestionType = {}));
var EnumArrangements;
(function (EnumArrangements) {
  EnumArrangements["AdjacentLeft"] = "is adjacent and left of";
  EnumArrangements["AdjacentRight"] = "is adjacent and right of";
  EnumArrangements["Next"] = "is next to";
  EnumArrangements["NStepsLeft"] = "is # steps left of";
  EnumArrangements["NStepsRight"] = "is # steps right of";
  EnumArrangements["Left"] = "is at the left of";
  EnumArrangements["Right"] = "is at the right of";
  EnumArrangements["InFront"] = "is diametrically opposite to";
})(EnumArrangements || (EnumArrangements = {}));
;
const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const STRINGS = ["QAW", "QAR", "QAT", "QAP", "QAS", "QAD", "QAF", "QAG", "QAK", "QAL", "QAZ", "QAX", "QAC", "QAV", "QAB", "QAN", "QAM", "QEW", "QER", "QET", "QEP", "QES", "QED", "QEF", "QEG", "QEK", "QEL", "QEZ", "QEX", "QEC", "QEV", "QEB", "QEN", "QEM", "QIW", "QIR", "QIT", "QIP", "QIS", "QID", "QIF", "QIG", "QIK", "QIL", "QIZ", "QIX", "QIC", "QIV", "QIB", "QIN", "QIM", "QOW", "QOR", "QOT", "QOP", "QOS", "QOD", "QOF", "QOG", "QOK", "QOL", "QOZ", "QOX", "QOC", "QOV", "QOB", "QON", "QOM", "QUW", "QUR", "QUT", "QUP", "QUS", "QUD", "QUF", "QUG", "QUK", "QUL", "QUZ", "QUX", "QUC", "QUV", "QUB", "QUN", "QUM", "WAQ", "WAR", "WAT", "WAP", "WAS", "WAD", "WAF", "WAG", "WAK", "WAL", "WAZ", "WAX", "WAC", "WAV", "WAB", "WAN", "WAM", "WEQ", "WER", "WET", "WEP", "WES", "WED", "WEF", "WEG", "WEK", "WEL", "WEZ", "WEX", "WEC", "WEV", "WEB", "WEN", "WEM", "WIQ", "WIR", "WIT", "WIP", "WIS", "WID", "WIF", "WIG", "WIK", "WIL", "WIZ", "WIX", "WIC", "WIV", "WIB", "WIN", "WIM", "WOQ", "WOR", "WOT", "WOP", "WOS", "WOD", "WOF", "WOG", "WOK", "WOL", "WOZ", "WOX", "WOC", "WOV", "WOB", "WON", "WOM", "WUQ", "WUR", "WUT", "WUP", "WUS", "WUD", "WUF", "WUG", "WUK", "WUL", "WUZ", "WUX", "WUC", "WUV", "WUB", "WUN", "WUM", "RAQ", "RAW", "RAT", "RAP", "RAS", "RAD", "RAF", "RAG", "RAK", "RAL", "RAZ", "RAX", "RAC", "RAV", "RAB", "RAN", "RAM", "REQ", "REW", "RET", "REP", "RES", "RED", "REF", "REG", "REK", "REL", "REZ", "REX", "REC", "REV", "REB", "REN", "REM", "RIQ", "RIW", "RIT", "RIP", "RIS", "RID", "RIF", "RIG", "RIK", "RIL", "RIZ", "RIX", "RIC", "RIV", "RIB", "RIN", "RIM", "ROQ", "ROW", "ROT", "ROP", "ROS", "ROD", "ROF", "ROG", "ROK", "ROL", "ROZ", "ROX", "ROC", "ROV", "ROB", "RON", "ROM", "RUQ", "RUW", "RUT", "RUP", "RUS", "RUD", "RUF", "RUG", "RUK", "RUL", "RUZ", "RUX", "RUC", "RUV", "RUB", "RUN", "RUM", "TAQ", "TAW", "TAR", "TAP", "TAS", "TAD", "TAF", "TAG", "TAK", "TAL", "TAZ", "TAX", "TAC", "TAV", "TAB", "TAN", "TAM", "TEQ", "TEW", "TER", "TEP", "TES", "TED", "TEF", "TEG", "TEK", "TEL", "TEZ", "TEX", "TEC", "TEV", "TEB", "TEN", "TEM", "TIQ", "TIW", "TIR", "TIP", "TIS", "TID", "TIF", "TIG", "TIK", "TIL", "TIZ", "TIX", "TIC", "TIV", "TIB", "TIN", "TIM", "TOQ", "TOW", "TOR", "TOP", "TOS", "TOD", "TOF", "TOG", "TOK", "TOL", "TOZ", "TOX", "TOC", "TOV", "TOB", "TON", "TOM", "TUQ", "TUW", "TUR", "TUP", "TUS", "TUD", "TUF", "TUG", "TUK", "TUL", "TUZ", "TUX", "TUC", "TUV", "TUB", "TUN", "TUM", "PAQ", "PAW", "PAR", "PAT", "PAS", "PAD", "PAF", "PAG", "PAK", "PAL", "PAZ", "PAX", "PAC", "PAV", "PAB", "PAN", "PAM", "PEQ", "PEW", "PER", "PET", "PES", "PED", "PEF", "PEG", "PEK", "PEL", "PEZ", "PEX", "PEC", "PEV", "PEB", "PEN", "PEM", "PIQ", "PIW", "PIR", "PIT", "PIS", "PID", "PIF", "PIG", "PIK", "PIL", "PIZ", "PIX", "PIC", "PIV", "PIB", "PIN", "PIM", "POQ", "POW", "POR", "POT", "POS", "POD", "POF", "POG", "POK", "POL", "POZ", "POX", "POC", "POV", "POB", "PON", "POM", "PUQ", "PUW", "PUR", "PUT", "PUS", "PUD", "PUF", "PUG", "PUK", "PUL", "PUZ", "PUX", "PUC", "PUV", "PUB", "PUN", "PUM", "SAQ", "SAW", "SAR", "SAT", "SAP", "SAD", "SAF", "SAG", "SAK", "SAL", "SAZ", "SAX", "SAC", "SAV", "SAB", "SAN", "SAM", "SEQ", "SEW", "SER", "SET", "SEP", "SED", "SEF", "SEG", "SEK", "SEL", "SEZ", "SEX", "SEC", "SEV", "SEB", "SEN", "SEM", "SIQ", "SIW", "SIR", "SIT", "SIP", "SID", "SIF", "SIG", "SIK", "SIL", "SIZ", "SIX", "SIC", "SIV", "SIB", "SIN", "SIM", "SOQ", "SOW", "SOR", "SOT", "SOP", "SOD", "SOF", "SOG", "SOK", "SOL", "SOZ", "SOX", "SOC", "SOV", "SOB", "SON", "SOM", "SUQ", "SUW", "SUR", "SUT", "SUP", "SUD", "SUF", "SUG", "SUK", "SUL", "SUZ", "SUX", "SUC", "SUV", "SUB", "SUN", "SUM", "DAQ", "DAW", "DAR", "DAT", "DAP", "DAS", "DAF", "DAG", "DAK", "DAL", "DAZ", "DAX", "DAC", "DAV", "DAB", "DAN", "DAM", "DEQ", "DEW", "DER", "DET", "DEP", "DES", "DEF", "DEG", "DEK", "DEL", "DEZ", "DEX", "DEC", "DEV", "DEB", "DEN", "DEM", "DIQ", "DIW", "DIR", "DIT", "DIP", "DIS", "DIF", "DIG", "DIK", "DIL", "DIZ", "DIX", "DIC", "DIV", "DIB", "DIN", "DIM", "DOQ", "DOW", "DOR", "DOT", "DOP", "DOS", "DOF", "DOG", "DOK", "DOL", "DOZ", "DOX", "DOC", "DOV", "DOB", "DON", "DOM", "DUQ", "DUW", "DUR", "DUT", "DUP", "DUS", "DUF", "DUG", "DUK", "DUL", "DUZ", "DUX", "DUC", "DUV", "DUB", "DUN", "DUM", "FAQ", "FAW", "FAR", "FAT", "FAP", "FAS", "FAD", "FAG", "FAK", "FAL", "FAZ", "FAX", "FAC", "FAV", "FAB", "FAN", "FAM", "FEQ", "FEW", "FER", "FET", "FEP", "FES", "FED", "FEG", "FEK", "FEL", "FEZ", "FEX", "FEC", "FEV", "FEB", "FEN", "FEM", "FIQ", "FIW", "FIR", "FIT", "FIP", "FIS", "FID", "FIG", "FIK", "FIL", "FIZ", "FIX", "FIC", "FIV", "FIB", "FIN", "FIM", "FOQ", "FOW", "FOR", "FOT", "FOP", "FOS", "FOD", "FOG", "FOK", "FOL", "FOZ", "FOX", "FOC", "FOV", "FOB", "FON", "FOM", "FUQ", "FUW", "FUR", "FUT", "FUP", "FUS", "FUD", "FUG", "FUK", "FUL", "FUZ", "FUX", "FUC", "FUV", "FUB", "FUN", "FUM", "GAQ", "GAW", "GAR", "GAT", "GAP", "GAS", "GAD", "GAF", "GAK", "GAL", "GAZ", "GAX", "GAC", "GAV", "GAB", "GAN", "GAM", "GEQ", "GEW", "GER", "GET", "GEP", "GES", "GED", "GEF", "GEK", "GEL", "GEZ", "GEX", "GEC", "GEV", "GEB", "GEN", "GEM", "GIQ", "GIW", "GIR", "GIT", "GIP", "GIS", "GID", "GIF", "GIK", "GIL", "GIZ", "GIX", "GIC", "GIV", "GIB", "GIN", "GIM", "GOQ", "GOW", "GOR", "GOT", "GOP", "GOS", "GOD", "GOF", "GOK", "GOL", "GOZ", "GOX", "GOC", "GOV", "GOB", "GON", "GOM", "GUQ", "GUW", "GUR", "GUT", "GUP", "GUS", "GUD", "GUF", "GUK", "GUL", "GUZ", "GUX", "GUC", "GUV", "GUB", "GUN", "GUM", "KAQ", "KAW", "KAR", "KAT", "KAP", "KAS", "KAD", "KAF", "KAG", "KAL", "KAZ", "KAX", "KAC", "KAV", "KAB", "KAN", "KAM", "KEQ", "KEW", "KER", "KET", "KEP", "KES", "KED", "KEF", "KEG", "KEL", "KEZ", "KEX", "KEC", "KEV", "KEB", "KEN", "KEM", "KIQ", "KIW", "KIR", "KIT", "KIP", "KIS", "KID", "KIF", "KIG", "KIL", "KIZ", "KIX", "KIC", "KIV", "KIB", "KIN", "KIM", "KOQ", "KOW", "KOR", "KOT", "KOP", "KOS", "KOD", "KOF", "KOG", "KOL", "KOZ", "KOX", "KOC", "KOV", "KOB", "KON", "KOM", "KUQ", "KUW", "KUR", "KUT", "KUP", "KUS", "KUD", "KUF", "KUG", "KUL", "KUZ", "KUX", "KUC", "KUV", "KUB", "KUN", "KUM", "LAQ", "LAW", "LAR", "LAT", "LAP", "LAS", "LAD", "LAF", "LAG", "LAK", "LAZ", "LAX", "LAC", "LAV", "LAB", "LAN", "LAM", "LEQ", "LEW", "LER", "LET", "LEP", "LES", "LED", "LEF", "LEG", "LEK", "LEZ", "LEX", "LEC", "LEV", "LEB", "LEN", "LEM", "LIQ", "LIW", "LIR", "LIT", "LIP", "LIS", "LID", "LIF", "LIG", "LIK", "LIZ", "LIX", "LIC", "LIV", "LIB", "LIN", "LIM", "LOQ", "LOW", "LOR", "LOT", "LOP", "LOS", "LOD", "LOF", "LOG", "LOK", "LOZ", "LOX", "LOC", "LOV", "LOB", "LON", "LOM", "LUQ", "LUW", "LUR", "LUT", "LUP", "LUS", "LUD", "LUF", "LUG", "LUK", "LUZ", "LUX", "LUC", "LUV", "LUB", "LUN", "LUM", "ZAQ", "ZAW", "ZAR", "ZAT", "ZAP", "ZAS", "ZAD", "ZAF", "ZAG", "ZAK", "ZAL", "ZAX", "ZAC", "ZAV", "ZAB", "ZAN", "ZAM", "ZEQ", "ZEW", "ZER", "ZET", "ZEP", "ZES", "ZED", "ZEF", "ZEG", "ZEK", "ZEL", "ZEX", "ZEC", "ZEV", "ZEB", "ZEN", "ZEM", "ZIQ", "ZIW", "ZIR", "ZIT", "ZIP", "ZIS", "ZID", "ZIF", "ZIG", "ZIK", "ZIL", "ZIX", "ZIC", "ZIV", "ZIB", "ZIN", "ZIM", "ZOQ", "ZOW", "ZOR", "ZOT", "ZOP", "ZOS", "ZOD", "ZOF", "ZOG", "ZOK", "ZOL", "ZOX", "ZOC", "ZOV", "ZOB", "ZON", "ZOM", "ZUQ", "ZUW", "ZUR", "ZUT", "ZUP", "ZUS", "ZUD", "ZUF", "ZUG", "ZUK", "ZUL", "ZUX", "ZUC", "ZUV", "ZUB", "ZUN", "ZUM", "XAQ", "XAW", "XAR", "XAT", "XAP", "XAS", "XAD", "XAF", "XAG", "XAK", "XAL", "XAZ", "XAC", "XAV", "XAB", "XAN", "XAM", "XEQ", "XEW", "XER", "XET", "XEP", "XES", "XED", "XEF", "XEG", "XEK", "XEL", "XEZ", "XEC", "XEV", "XEB", "XEN", "XEM", "XIQ", "XIW", "XIR", "XIT", "XIP", "XIS", "XID", "XIF", "XIG", "XIK", "XIL", "XIZ", "XIC", "XIV", "XIB", "XIN", "XIM", "XOQ", "XOW", "XOR", "XOT", "XOP", "XOS", "XOD", "XOF", "XOG", "XOK", "XOL", "XOZ", "XOC", "XOV", "XOB", "XON", "XOM", "XUQ", "XUW", "XUR", "XUT", "XUP", "XUS", "XUD", "XUF", "XUG", "XUK", "XUL", "XUZ", "XUC", "XUV", "XUB", "XUN", "XUM", "CAQ", "CAW", "CAR", "CAT", "CAP", "CAS", "CAD", "CAF", "CAG", "CAK", "CAL", "CAZ", "CAX", "CAV", "CAB", "CAN", "CAM", "CEQ", "CEW", "CER", "CET", "CEP", "CES", "CED", "CEF", "CEG", "CEK", "CEL", "CEZ", "CEX", "CEV", "CEB", "CEN", "CEM", "CIQ", "CIW", "CIR", "CIT", "CIP", "CIS", "CID", "CIF", "CIG", "CIK", "CIL", "CIZ", "CIX", "CIV", "CIB", "CIN", "CIM", "COQ", "COW", "COR", "COT", "COP", "COS", "COD", "COF", "COG", "COK", "COL", "COZ", "COX", "COV", "COB", "CON", "COM", "CUQ", "CUW", "CUR", "CUT", "CUP", "CUS", "CUD", "CUF", "CUG", "CUK", "CUL", "CUZ", "CUX", "CUV", "CUB", "CUN", "CUM", "VAQ", "VAW", "VAR", "VAT", "VAP", "VAS", "VAD", "VAF", "VAG", "VAK", "VAL", "VAZ", "VAX", "VAC", "VAB", "VAN", "VAM", "VEQ", "VEW", "VER", "VET", "VEP", "VES", "VED", "VEF", "VEG", "VEK", "VEL", "VEZ", "VEX", "VEC", "VEB", "VEN", "VEM", "VIQ", "VIW", "VIR", "VIT", "VIP", "VIS", "VID", "VIF", "VIG", "VIK", "VIL", "VIZ", "VIX", "VIC", "VIB", "VIN", "VIM", "VOQ", "VOW", "VOR", "VOT", "VOP", "VOS", "VOD", "VOF", "VOG", "VOK", "VOL", "VOZ", "VOX", "VOC", "VOB", "VON", "VOM", "VUQ", "VUW", "VUR", "VUT", "VUP", "VUS", "VUD", "VUF", "VUG", "VUK", "VUL", "VUZ", "VUX", "VUC", "VUB", "VUN", "VUM", "BAQ", "BAW", "BAR", "BAT", "BAP", "BAS", "BAD", "BAF", "BAG", "BAK", "BAL", "BAZ", "BAX", "BAC", "BAV", "BAN", "BAM", "BEQ", "BEW", "BER", "BET", "BEP", "BES", "BED", "BEF", "BEG", "BEK", "BEL", "BEZ", "BEX", "BEC", "BEV", "BEN", "BEM", "BIQ", "BIW", "BIR", "BIT", "BIP", "BIS", "BID", "BIF", "BIG", "BIK", "BIL", "BIZ", "BIX", "BIC", "BIV", "BIN", "BIM", "BOQ", "BOW", "BOR", "BOT", "BOP", "BOS", "BOD", "BOF", "BOG", "BOK", "BOL", "BOZ", "BOX", "BOC", "BOV", "BON", "BOM", "BUQ", "BUW", "BUR", "BUT", "BUP", "BUS", "BUD", "BUF", "BUG", "BUK", "BUL", "BUZ", "BUX", "BUC", "BUV", "BUN", "BUM", "NAQ", "NAW", "NAR", "NAT", "NAP", "NAS", "NAD", "NAF", "NAG", "NAK", "NAL", "NAZ", "NAX", "NAC", "NAV", "NAB", "NAM", "NEQ", "NEW", "NER", "NET", "NEP", "NES", "NED", "NEF", "NEG", "NEK", "NEL", "NEZ", "NEX", "NEC", "NEV", "NEB", "NEM", "NIQ", "NIW", "NIR", "NIT", "NIP", "NIS", "NID", "NIF", "NIG", "NIK", "NIL", "NIZ", "NIX", "NIC", "NIV", "NIB", "NIM", "NOQ", "NOW", "NOR", "NOT", "NOP", "NOS", "NOD", "NOF", "NOG", "NOK", "NOL", "NOZ", "NOX", "NOC", "NOV", "NOB", "NOM", "NUQ", "NUW", "NUR", "NUT", "NUP", "NUS", "NUD", "NUF", "NUG", "NUK", "NUL", "NUZ", "NUX", "NUC", "NUV", "NUB", "NUM", "MAQ", "MAW", "MAR", "MAT", "MAP", "MAS", "MAD", "MAF", "MAG", "MAK", "MAL", "MAZ", "MAX", "MAC", "MAV", "MAB", "MAN", "MEQ", "MEW", "MER", "MET", "MEP", "MES", "MED", "MEF", "MEG", "MEK", "MEL", "MEZ", "MEX", "MEC", "MEV", "MEB", "MEN", "MIQ", "MIW", "MIR", "MIT", "MIP", "MIS", "MID", "MIF", "MIG", "MIK", "MIL", "MIZ", "MIX", "MIC", "MIV", "MIB", "MIN", "MOQ", "MOW", "MOR", "MOT", "MOP", "MOS", "MOD", "MOF", "MOG", "MOK", "MOL", "MOZ", "MOX", "MOC", "MOV", "MOB", "MON", "MUQ", "MUW", "MUR", "MUT", "MUP", "MUS", "MUD", "MUF", "MUG", "MUK", "MUL", "MUZ", "MUX", "MUC", "MUV", "MUB", "MUN"];
const VALID_RULES = ["0001", "1011", "0221", "1231", "0021", "1031", "0112", "1012", "1232", "0332", "0132", "1032", "0223", "2023", "3033", "1233", "0023", "1033", "0114", "2024", "1234", "0134", "1034", "0024"];
const FORMS = [['All <span class="subject">$</span> is <span class="subject">$</span>', 'No <span class="subject">$</span> is <span class="subject">$</span>', 'Some <span class="subject">$</span> is <span class="subject">$</span>', 'Some <span class="subject">$</span> is not <span class="subject">$</span>'], ['<span class="is-negated">No</span> <span class="subject">$</span> is <span class="subject">$</span>', '<span class="is-negated">All</span> <span class="subject">$</span> is <span class="subject">$</span>', 'Some <span class="subject">$</span> <span class="is-negated">is not</span> <span class="subject">$</span>', 'Some <span class="subject">$</span> <span class="is-negated">is</span> <span class="subject">$</span>']];
const NOUNS = ["Acrobat", "Afro", "Albatross", "Algae", "Alligator", "Almond", "Alpaca", "Amber", "Ambulance", "Amethyst", "Amulet", "Andes", "Ankle", "Anklet", "Ant", "Antlers", "Anvil", "Apartment", "Apple", "Apricot", "Aquarium", "Arch", "Architect", "Arena", "Armadillo", "Armchair", "Armor", "Arrow", "Artichoke", "Artist", "Asteroid", "Astronaut", "Athlete", "Atom", "Attic", "Aubergine", "Aunt", "Avocado", "Baboon", "Baby", "Back", "Backpack", "Badge", "Badger", "Bag", "Bagel", "Bakery", "Baklava", "Balcony", "Bald", "Ball", "Ballerina", "Balloon", "Bamboo", "Banana", "Bandage", "Bandana", "Banjo", "Bank", "Banner", "Bar", "Barbecue", "Barbell", "Barbie", "Barge", "Barley", "Barn", "Barracuda", "Barrel", "Baseball", "Basement", "Basin", "Basket", "Basketball", "Bass", "Bassoon", "Bat", "Bathrobe", "Bathroom", "Bathtub", "Bayonet", "Beach", "Bead", "Beanbag", "Beanie", "Beans", "Beanstalk", "Bear", "Beard", "Beast", "Beaver", "Bed", "Bedbug", "Bedroom", "Beehive", "Beer", "Beet", "Beetle", "Bell", "Belt", "Bench", "Beret", "Bermudas", "Berry", "Bicycle", "Bigfoot", "Bike", "Bikini", "Bill", "Binoculars", "Birch", "Bird", "Birdcage", "Biscotti", "Biscuit", "Bison", "Black", "Blackberry", "Blackboard", "Blade", "Blazer", "Blender", "Blimp", "Blind", "Block", "Blouse", "Blowfish", "Blueberry", "Blush", "Boa", "Board", "Boardwalk", "Boat", "Bobcat", "Bobsled", "Body", "Bog", "Boiler", "Bolt", "Bomb", "Bonbon", "Bones", "Bonsai", "Book", "Bookcase", "Bookend", "Booklet", "Bookstore", "Boombox", "Booster", "Booth", "Boots", "Booty", "Boulevard", "Bow", "Bowling", "Box", "Boxer", "Boy", "Brace", "Bracelet", "Brain", "Brake", "Branch", "Brandy", "Brass", "Brassiere", "Brave", "Brazier", "Bread", "Breakfast", "Brick", "Bridal", "Bridge", "Briefcase", "Broadway", "Broccoli", "Broker", "Broom", "Broth", "Brother", "Brunette", "Brush", "Bubble", "Bucket", "Buckles", "Bud", "Buffalo", "Buffet", "Builder", "Bulb", "Bulldozer", "Bullet", "Bumper", "Bun", "Buoy", "Burger", "Burrito", "Bus", "Bush", "Butcher", "Butler", "Butter", "Buttercup", "Button", "Buttons", "Cab", "Cabbage", "Cabin", "Cabinet", "Cable", "Cacao", "Cactus", "Cadet", "Cafe", "Cage", "Cake", "Calculator", "Calendar", "Calf", "Caliber", "Call", "Camcorder", "Camel", "Camera", "Camp", "Campfire", "Can", "Canal", "Candle", "Candy", "Cane", "Cannoli", "Canoe", "Canon", "Canopy", "Canvas", "Canyon", "Cap", "Cape", "Cappuccino", "Captain", "Car", "Carbon", "Card", "Cardboard", "Cardigan", "Cargo", "Carp", "Carpenter", "Carpet", "Carriage", "Carrot", "Cart", "Cartoon", "Cartridge", "Cascade", "Case", "Cash", "Cashier", "Casino", "Casket", "Cast", "Castle", "Cat", "Catalog", "Catcher", "Caterpillar", "Cauldron", "Cave", "Caviar", "Ceiling", "Cell", "Cellar", "Cello", "Cement", "Cemetery", "Center", "Ceramic", "Cereal", "Certificate", "Chain", "Chair", "Chalk", "Chamber", "Chameleon", "Champagne", "Championship", "Chandelier", "Changer", "Channel", "Chapel", "Charger", "Chariot", "Chateau", "Check", "Checkbook", "Cheek", "Cheeks", "Cheer", "Cheese", "Cheetah", "Chef", "Cherry", "Chest", "Chestnut", "Chick", "Chicken", "Child", "Children", "Chili", "Chimney", "Chin", "China", "Chip", "Chips", "Chisel", "Chocolate", "Choir", "Choker", "Chop", "Chopper", "Chord", "Christmas", "Chrome", "Chuckle", "Church", "Cider", "Cigar", "Cinema", "Circle", "Circus", "Citadel", "Citizen", "City", "Clam", "Clamp", "Clap", "Clarinet", "Class", "Classroom", "Claw", "Clay", "Cleaner", "Clearing", "Clerk", "Click", "Client", "Cliff", "Climber", "Clip", "Clock", "Closet", "Cloth", "Clothes", "Cloud", "Club", "Coach", "Coal", "Coast", "Coat", "Cobalt", "Cobra", "Cockpit", "Cocktail", "Coconut", "Coffee", "Coil", "Coin", "Collar", "Collection", "College", "Colonel", "Colony", "Column", "Comb", "Comedy", "Commander", "Commission", "Computer", "Concert", "Condor", "Cone", "Confetti", "Container", "Contest", "Continent", "Cook", "Cooker", "Cookie", "Cookware", "Cooler", "Copper", "Copy", "Coral", "Cord", "Cork", "Corn", "Corner", "Corral", "Costume", "Cottage", "Cotton", "Couch", "Cougar", "Cousin", "Cow", "Cowboy", "Crab", "Crack", "Cracker", "Crane", "Crate", "Crater", "Cravat", "Crayon", "Creature", "Creme", "Crest", "Crib", "Cricket", "Crisp", "Critter", "Crocodile", "Croissant", "Cross", "Crossbow", "Crow", "Crown", "Crucible", "Crumb", "Crust", "Crystal", "Cucumber", "Cuff", "Cup", "Cupcake", "Currency", "Curtain", "Cushion", "Cymbal", "Daffodil", "Dagger", "Dahlia", "Daisy", "Dam", "Dancer", "Dandelion", "Dart", "Date", "Dates", "Daughter", "Dealer", "Deck", "Decoder", "Decoy", "Deer", "Demon", "Den", "Denim", "Dentist", "Deodorant", "Deputy", "Desert", "Designer", "Desk", "Dessert", "Detective", "Devil", "Diamond", "Diaper", "Diary", "Dice", "Dictator", "Digger", "Dime", "Diner", "Dinghy", "Dinosaur", "Diploma", "Diplomat", "Director", "Dirt", "Disco", "Dish", "Disk", "Diver", "Diving", "Djinn", "Dock", "Doctor", "Doe", "Dog", "Doll", "Dollar", "Dolphin", "Donkey", "Donor", "Door", "Doorknob", "Doorstep", "Dorm", "Dot", "Dough", "Dove", "Dragon", "Dragonfly", "Drain", "Drape", "Drawer", "Dress", "Dresser", "Drill", "Drink", "Driver", "Driveway", "Drone", "Drop", "Drug", "Drum", "Drummer", "Duck", "Duct", "Duel", "Dumbbell", "Dump", "Dune", "Dynamite", "Eagle", "Ear", "Earlobe", "Earn", "Earrings", "Ears", "Eclipse", "Eel", "Egg", "Eggplant", "Elbow", "Elder", "Elephant", "Elevator", "Elf", "Elk", "Ellipse", "Escort", "Eye", "Eyebrow", "Eyelid", "Factory", "Fairy", "Fan", "Fang", "Farm", "Farmer", "Fat", "Father", "Faucet", "Fax", "Feast", "Feed", "Fence", "Ferry", "Field", "Fig", "Fight", "Figure", "Film", "Finger", "Fire", "Firearm", "Fireplace", "Firework", "Firm", "Fish", "Fisherman", "Fist", "Flag", "Flame", "Flamingo", "Flannel", "Flash", "Flat", "Flea", "Fleet", "Flock", "Floor", "Florist", "Flour", "Flower", "Flute", "Fly", "Foam", "Fog", "Foil", "Fondue", "Food", "Foot", "Football", "Footprint", "Ford", "Forest", "Fork", "Fortress", "Fossil", "Fountain", "Fox", "Fracture", "France", "Freeze", "Fridge", "Frog", "Front", "Frost", "Fruit", "Fry", "Fuel", "Fur", "Furniture", "Galaxy", "Gander", "Gang", "Garage", "Garb", "Garden", "Garland", "Garlic", "Garment", "Gas", "Gasket", "Gate", "Gateway", "Gauge", "Gear", "Gecko", "Gel", "Gem", "Geranium", "Gesture", "Ghost", "Giant", "Gift", "Ginger", "Giraffe", "Girl", "Glass", "Glasses", "Glen", "Gloves", "Glue", "Gnat", "Goat", "Gold", "Goldfish", "Golf", "Gondola", "Gong", "Goose", "Gopher", "Gorilla", "Gothic", "Governor", "Graffiti", "Grains", "Granite", "Grape", "Grapes", "Graph", "Grass", "Grasshopper", "Gravy", "Grease", "Great", "Green", "Greenhouse", "Grid", "Grin", "Grocery", "Guitar", "Gull", "Gum", "Gun", "Gym", "Gymnast", "Hair", "Haircut", "Ham", "Hamburger", "Hammer", "Hand", "Handbag", "Handle", "Hangar", "Hanger", "Harbor", "Harpoon", "Hat", "Hatch", "Hatchet", "Hawk", "Hay", "Haze", "Head", "Headband", "Headlight", "Headline", "Headphone", "Headquarters", "Hearse", "Heart", "Heater", "Heels", "Helicopter", "Helmet", "Hen", "Herb", "Herbs", "Herring", "Hide", "Highway", "Hike", "Hill", "Hinge", "Hippopotamus", "Hit", "Hive", "Hockey", "Hog", "Hole", "Home", "Honey", "Hood", "Hoof", "Hook", "Horn", "Horse", "Hose", "Hospital", "Hostel", "Hostess", "Hot", "Hotel", "Hour", "Housing", "Howl", "Hub", "Huddle", "Hull", "Human", "Hummingbird", "Hump", "Hurricane", "Hut", "Hydrant", "Ice", "Iceberg", "Icecream", "Iguana", "Impala", "Inbox", "India", "Indigo", "Infant", "Injection", "Ink", "Insect", "Inspector", "Interpreter", "Invoice", "Iris", "Iron", "Island", "Jacket", "Jackpot", "Jade", "Jaguar", "Jail", "Jam", "Jar", "Jasmine", "Jaw", "Jazz", "Jeans", "Jeep", "Jelly", "Jellyfish", "Jet", "Jewel", "Jewelry", "Jockey", "Jog", "Journal", "Jug", "Juggler", "Juice", "Juicer", "Jump", "Jumper", "Jungle", "Kale", "Kangaroo", "Kayak", "Keel", "Kelp", "Kettle", "Key", "Keyboard", "Kick", "Kid", "Kidney", "King", "Kiss", "Kitchen", "Kite", "Kitten", "Kiwi", "Knee", "Knife", "Knight", "Knob", "Knot", "Koala", "Ladder", "Lady", "Ladybug", "Lake", "Lamb", "Lamp", "Lantern", "Laptop", "Laser", "Laundry", "Lava", "Lavender", "Lawn", "Lawyer", "Lead", "Leaf", "League", "Leash", "Leather", "Leave", "Leaves", "Ledge", "Leech", "Leg", "Legging", "Leggings", "Lemon", "Lemonade", "Lens", "Leopard", "Letter", "Lever", "Library", "Lid", "Light", "Lighthouse", "Lightning", "Lilac", "Lily", "Lime", "Liner", "Lion", "Lip", "Lips", "Litter", "Lizard", "Llama", "Loaf", "Lobster", "Lock", "Locomotive", "Lodge", "Lollipop", "Luggage", "Lunchbox", "Lung", "Lynx", "Lyre", "Lyric", "Machine", "Magician", "Magnet", "Magnolia", "Mail", "Mailbox", "Makeup", "Man", "Mango", "Manhole", "Mansion", "Map", "Maple", "Marble", "Mars", "Martian", "Mask", "Matrix", "Mattress", "Mature", "Meadow", "Meal", "Measure", "Meat", "Mechanic", "Medal", "Medicine", "Melon", "Menu", "Mercury", "Meteor", "Meter", "Microphone", "Microscope", "Microwave", "Mile", "Milk", "Mill", "Miller", "Miss", "Mist", "Mister", "Mistress", "Mitt", "Mitten", "Mixer", "Mobile", "Mock", "Mole", "Molecule", "Money", "Monopoly", "Monument", "Moon", "Moose", "Mop", "Mosaic", "Mosque", "Mosquito", "Moss", "Mother", "Motor", "Motorcycle", "Mountain", "Mouse", "Moustache", "Mouth", "Movie", "Mud", "Mug", "Mulch", "Muscle", "Museum", "Mushroom", "Musician", "Nail", "Napkin", "Nautilus", "Navy", "Neck", "Necklace", "Needle", "Nest", "Newspaper", "Night", "Ninja", "Noodles", "North", "Nose", "Notebook", "Nun", "Nurse", "Nut", "Nylon", "Oar", "Oat", "Oboe", "Ocean", "Octopus", "Oil", "Olive", "Omelet", "Onion", "Orange", "Orchid", "Organ", "Ornament", "Ostrich", "Otter", "Oval", "Oven", "Owl", "Ox", "Oyster", "Pad", "Pail", "Paint", "Painter", "Palace", "Palette", "Palm", "Pan", "Pancake", "Panda", "Panel", "Pansy", "Panther", "Pants", "Parachute", "Parfume", "Park", "Parrot", "Passport", "Pasta", "Paste", "Pastor", "Pastry", "Paw", "Pawn", "Peacock", "Peanut", "Pear", "Peasant", "Pedal", "Pedestrian", "Pediatrician", "Peel", "Pen", "Pencil", "Pendant", "Penguin", "Penny", "Pepper", "Pest", "Pet", "Pharmacist", "Pharmacy", "Phone", "Photo", "Piano", "Pickle", "Pie", "Pier", "Pig", "Pigeon", "Pigment", "Pike", "Pilgrim", "Pill", "Pillar", "Pillow", "Pin", "Pineapple", "Pink", "Pipe", "Pirate", "Pitcher", "Pizza", "Plan", "Plane", "Plant", "Plasma", "Plastic", "Plate", "Plates", "Plow", "Plumber", "Plume", "Pocket", "Poker", "Police", "Policeman", "Polish", "Politician", "Polo", "Pond", "Pony", "Pool", "Pop", "Popcorn", "Pope", "Poppy", "Porch", "Pork", "Post", "Postman", "Pot", "Potato", "Pottery", "Pouch", "Pound", "Powder", "Prairie", "Pregnancy", "Pretzel", "Prey", "Price", "Priest", "Print", "Printer", "Prism", "Prison", "Produce", "Projection", "Promenade", "Propeller", "Protein", "Pub", "Puddle", "Puff", "Pulley", "Pump", "Pumpkin", "Punch", "Pupil", "Puppet", "Puppy", "Purple", "Purse", "Push", "Puzzle", "Pyramid", "Python", "Quartz", "Quiz", "Rabbit", "Raccoon", "Radar", "Radiator", "Radio", "Rag", "Rail", "Railroad", "Rain", "Rainbow", "Ram", "Ranch", "Receiver", "Recipe", "Red", "Reed", "Referee", "Refrigerator", "Relic", "Resort", "Restaurant", "Ribbon", "Ribs", "Rice", "Rider", "Rifle", "Ring", "Rink", "Road", "Robot", "Rock", "Rocket", "Rod", "Roller", "Roof", "Room", "Root", "Rope", "Rose", "Rot", "Rowboat", "Rubber", "Rug", "Rugby", "Ruins", "Ruler", "Rust", "Sack", "Sacred", "Saddle", "Saffron", "Sailboat", "Sailor", "Salad", "Salmon", "Salon", "Salt", "Sandal", "Sandals", "Sandcastle", "Sandwich", "Sapphire", "Satellite", "Satin", "Sauce", "Saucer", "Savage", "Saw", "Saxophone", "Scale", "Scanner", "Scarecrow", "Scarf", "School", "Scissors", "Scooter", "Screen", "Screw", "Sculptor", "Sculpture", "Seal", "Seat", "Seed", "Shack", "Shampoo", "Shark", "Shed", "Sheep", "Sheet", "Shelf", "Shell", "Shelter", "Shield", "Ship", "Shirt", "Shoe", "Shoes", "Shop", "Shorts", "Shower", "Shrimp", "Sick", "Sidewalk", "Silk", "Silver", "Singer", "Sink", "Skate", "Skater", "Skeleton", "Ski", "Skin", "Skirt", "Skull", "Skunk", "Sky", "Skyscraper", "Sleep", "Slice", "Slide", "Slipper", "Slippers", "Slug", "Smoke", "Snack", "Snake", "Sneaker", "Sneeze", "Sniff", "Snow", "Snowball", "Snowboard", "Snowflake", "Snowman", "Soap", "Soccer", "Sock", "Socks", "Soda", "Sofa", "Soil", "Soldier", "Son", "Sorbet", "Soup", "Spade", "Spaghetti", "Spare", "Sparrow", "Speaker", "Spear", "Spider", "Spiral", "Spirit", "Spit", "Splash", "Split", "Sponge", "Spoon", "Spray", "Spring", "Sprinkler", "Squad", "Square", "Squat", "Squirrel", "Stain", "Stair", "Stamp", "Star", "Station", "Stereo", "Stick", "Sticker", "Stitch", "Stomach", "Stove", "Strap", "Straw", "Strawberry", "Stream", "Street", "Strobe", "Submarine", "Subway", "Succulent", "Sugar", "Suit", "Suitcase", "Sulfur", "Sun", "Sundae", "Sunflower", "Sunglasses", "Supermarket", "Supernova", "Surfboard", "Surgeon", "Sushi", "Swamp", "Swan", "Swarm", "Sweater", "Sweet", "Swim", "Swimmer", "Sword", "Table", "Tablet", "Taco", "Tail", "Tailor", "Tangerine", "Tank", "Tanker", "Tap", "Tape", "Target", "Tattoo", "Tavern", "Taxi", "Tea", "Teacher", "Tear", "Teddy", "Teeth", "Telephone", "Telescope", "Television", "Temple", "Tennis", "Terrarium", "Textbook", "Theater", "Thermometer", "Thermos", "Thief", "Thigh", "Thorn", "Throne", "Throttle", "Thunder", "Tiger", "Tile", "Timer", "Tin", "Tire", "Toad", "Toast", "Toaster", "Tobacco", "Toe", "Toes", "Toilet", "Tomato", "Tomb", "Tongue", "Tool", "Tooth", "Tortilla", "Tortoise", "Towel", "Tower", "Town", "Toy", "Tractor", "Trader", "Tram", "Trampoline", "Trap", "Tray", "Treasure", "Tree", "Triangle", "Tribe", "Tricycle", "Trolley", "Troop", "Trophy", "Trousers", "Trout", "Truck", "Truffle", "Trumpet", "Trunk", "Tube", "Tulip", "Tuna", "Tunnel", "Turban", "Turbine", "Turkey", "Turtle", "Tusk", "Twine", "Umbrella", "Underwear", "Unicorn", "Uniform", "Vaccine", "Vacuum", "Valentine", "Van", "Vanilla", "Vase", "Vault", "Vegetable", "Vehicle", "Vessel", "Villa", "Vinegar", "Vinyl", "Violet", "Violin", "Violinist", "Viper", "Volcano", "Vortex", "Vulture", "Wafer", "Waffle", "Wagon", "Waiter", "Wallet", "Walnut", "Wardrobe", "Warrior", "Wasabi", "Waste", "Watch", "Water", "Waterfall", "Wax", "Weapon", "Weasel", "Wedding", "Whale", "Wheat", "Wheel", "Whip", "White", "Wick", "Widow", "Wife", "Willow", "Window", "Wing", "Winter", "Witch", "Wobble", "Wolf", "Woman", "Wood", "Woodpecker", "Wool", "Worm", "Wrench", "Wrestler", "Writer", "Xylophone", "Yacht", "Yam", "Yoga", "Yogurt", "Yolk", "Zebra", "Zen", "Zero", "Zip", "Zipper", "Zoo"];

/***/ }),

/***/ 8266:
/*!*************************************************************!*\
  !*** ./src/app/syllogimous/constants/settings.constants.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DEFAULT_ENABLED_FLAGS": () => (/* binding */ DEFAULT_ENABLED_FLAGS),
/* harmony export */   "EnumQuestionGroup": () => (/* binding */ EnumQuestionGroup),
/* harmony export */   "QUESTION_TYPE_SETTING_PARAMS": () => (/* binding */ QUESTION_TYPE_SETTING_PARAMS)
/* harmony export */ });
/* harmony import */ var _question_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./question.constants */ 6189);

var EnumQuestionGroup;
(function (EnumQuestionGroup) {
  EnumQuestionGroup["Comparison"] = "Comparison";
  EnumQuestionGroup["Direction"] = "Direction";
  EnumQuestionGroup["Arrangement"] = "Arrangement";
})(EnumQuestionGroup || (EnumQuestionGroup = {}));
const QUESTION_TYPE_SETTING_PARAMS = {
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Distinction]: {
    enabled: true,
    minNumOfPremises: 2,
    maxNumOfPremises: 20,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonNumerical]: {
    enabled: true,
    minNumOfPremises: 2,
    maxNumOfPremises: 20,
    basic: true,
    group: EnumQuestionGroup.Comparison
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonChronological]: {
    enabled: true,
    minNumOfPremises: 2,
    maxNumOfPremises: 20,
    basic: true,
    group: EnumQuestionGroup.Comparison
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Syllogism]: {
    enabled: true,
    minNumOfPremises: 2,
    maxNumOfPremises: 20,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LinearArrangement]: {
    enabled: true,
    minNumOfPremises: 2,
    maxNumOfPremises: 20,
    basic: true,
    group: EnumQuestionGroup.Arrangement
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CircularArrangement]: {
    enabled: true,
    minNumOfPremises: 2,
    maxNumOfPremises: 20,
    basic: true,
    group: EnumQuestionGroup.Arrangement
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction]: {
    enabled: true,
    minNumOfPremises: 2,
    maxNumOfPremises: 20,
    basic: true,
    group: EnumQuestionGroup.Direction
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DSpatial]: {
    enabled: true,
    minNumOfPremises: 2,
    maxNumOfPremises: 20,
    basic: true,
    group: EnumQuestionGroup.Direction
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DTemporal]: {
    enabled: true,
    minNumOfPremises: 2,
    maxNumOfPremises: 20,
    basic: true,
    group: EnumQuestionGroup.Direction
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.GraphMatching]: {
    enabled: true,
    minNumOfPremises: 2,
    maxNumOfPremises: 20,
    basic: false
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Analogy]: {
    enabled: true,
    minNumOfPremises: 3,
    maxNumOfPremises: 20,
    basic: false
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Binary]: {
    enabled: true,
    minNumOfPremises: 4,
    maxNumOfPremises: 20,
    basic: false
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PropositionalLogic]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 8,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTables]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 6,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ArgumentValidity]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 6,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PredicateLogic]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 8,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ConstraintSatisfaction]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 7,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.SetLogic]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 8,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.RelationProperties]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 8,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ModalLogic]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 6,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.EpistemicLogic]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 7,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CounterfactualLogic]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 6,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.InconsistencyDetection]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 8,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CodeBreaking]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 6,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.StateMachines]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 10,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LogicalPlanning]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 8,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTellers]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 6,
    basic: true
  },
  [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Counterexamples]: {
    enabled: false,
    minNumOfPremises: 2,
    maxNumOfPremises: 6,
    basic: true
  }
};
const DEFAULT_ENABLED_FLAGS = {
  meaningfulWords: true,
  meta: true,
  negation: true,
  binary: {
    and: true,
    nand: true,
    or: true,
    nor: true,
    xor: true,
    xnor: true
  }
};

/***/ }),

/***/ 3024:
/*!*************************************************************!*\
  !*** ./src/app/syllogimous/constants/stimulus.constants.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ABSTRACT_SYMBOLS": () => (/* binding */ ABSTRACT_SYMBOLS),
/* harmony export */   "ADJECTIVES": () => (/* binding */ ADJECTIVES),
/* harmony export */   "EMOJI_SYMBOLS": () => (/* binding */ EMOJI_SYMBOLS),
/* harmony export */   "createGarbageWordPool": () => (/* binding */ createGarbageWordPool)
/* harmony export */ });
const ADJECTIVES = ["Able", "Agile", "Alert", "Amber", "Ancient", "Balanced", "Bold", "Bright", "Calm", "Careful", "Clever", "Cold", "Complex", "Curious", "Dark", "Deep", "Direct", "Early", "Easy", "Even", "Exact", "Fast", "Firm", "Flexible", "Fresh", "Gentle", "Golden", "Green", "Happy", "Heavy", "Hidden", "High", "Honest", "Ideal", "Kind", "Large", "Late", "Light", "Linear", "Lively", "Logical", "Long", "Low", "Modern", "Narrow", "Near", "New", "Open", "Patient", "Plain", "Precise", "Quick", "Quiet", "Rare", "Ready", "Red", "Round", "Safe", "Sharp", "Short", "Silent", "Simple", "Slow", "Small", "Smooth", "Soft", "Solid", "Stable", "Steady", "Strong", "Tall", "Thin", "True", "Vast", "Warm", "Wide", "Wise", "Young", "Blue", "Brave"];
const EMOJI_SYMBOLS = ["🐶", "🐱", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷", "🐸", "🐵", "🦄", "🐝", "🦋", "🐢", "🐙", "🦀", "🐠", "🐬", "🍎", "🍋", "🍇", "🍓", "🥝", "🥕", "🌽", "🍄", "🌻", "🌵", "⚽", "🏀", "🎲", "🎯", "🎸", "🎹", "🚗", "🚲", "🚀", "✈️", "⌚", "💡", "🔑", "🔔", "📘", "✏️", "🧲", "🧩", "💎", "🪁", "☀️", "🌙", "⭐", "⚡", "🔥", "💧", "❄️", "🌈", "☁️", "🌊"];
const ABSTRACT_SYMBOLS = ["◈", "◇", "◆", "◉", "◎", "○", "●", "◐", "◑", "◒", "◓", "◔", "△", "▲", "▽", "▼", "◁", "◀", "▷", "▶", "⬡", "⬢", "⬣", "⬟", "✦", "✧", "✩", "✪", "✫", "✬", "✭", "✮", "⊕", "⊗", "⊙", "⊛", "⌁", "⌂", "⌘", "⌬", "⍟", "⎔", "⏣", "⟁", "⟐", "⟡", "⧆", "⧇", "♠", "♣", "♥", "♦", "☀", "☂", "☄", "☯", "⚑", "⚙", "⚛", "⚜"];
function createGarbageWordPool(length = 3, size = 512) {
  const consonants = "BCDFGHJKLMNPQRSTVWXZ";
  const pool = [];
  for (let value = 0; value < size; value++) {
    let current = value;
    let word = "";
    for (let index = 0; index < length; index++) {
      word += consonants[current % consonants.length];
      current = Math.floor(current / consonants.length) + index * 7;
    }
    pool.push(word);
  }
  return [...new Set(pool)];
}

/***/ }),

/***/ 9182:
/*!****************************************************************!*\
  !*** ./src/app/syllogimous/constants/syllogimous.constants.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EnumScreens": () => (/* binding */ EnumScreens),
/* harmony export */   "EnumTiers": () => (/* binding */ EnumTiers),
/* harmony export */   "INF": () => (/* binding */ INF),
/* harmony export */   "NO_DATA": () => (/* binding */ NO_DATA),
/* harmony export */   "ORDERED_QUESTION_TYPES": () => (/* binding */ ORDERED_QUESTION_TYPES),
/* harmony export */   "ORDERED_TIERS": () => (/* binding */ ORDERED_TIERS),
/* harmony export */   "TIERS_MATRIX": () => (/* binding */ TIERS_MATRIX),
/* harmony export */   "TIER_COLORS": () => (/* binding */ TIER_COLORS),
/* harmony export */   "TIER_SCORE_ADJUSTMENTS": () => (/* binding */ TIER_SCORE_ADJUSTMENTS),
/* harmony export */   "TIER_SCORE_RANGES": () => (/* binding */ TIER_SCORE_RANGES)
/* harmony export */ });
/* harmony import */ var _question_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./question.constants */ 6189);

const INF = Infinity;
var EnumScreens;
(function (EnumScreens) {
  EnumScreens["Intro"] = "Intro";
  EnumScreens["Start"] = "Start";
  EnumScreens["Tutorial"] = "Tutorial";
  EnumScreens["Game"] = "Game";
  EnumScreens["Feedback"] = "Feedback";
  EnumScreens["History"] = "History";
  EnumScreens["Tutorials"] = "Tutorials";
  EnumScreens["Stats"] = "Stats";
  EnumScreens["PlaygroundMode"] = "Playground Mode";
  EnumScreens["Settings"] = "Settings";
  EnumScreens["TiersMatrix"] = "Tiers Matrix";
  EnumScreens["OtherGames"] = "Other Games";
})(EnumScreens || (EnumScreens = {}));
var EnumTiers;
(function (EnumTiers) {
  EnumTiers["Adept"] = "Adept";
  EnumTiers["Scholar"] = "Scholar";
  EnumTiers["Savant"] = "Savant";
  EnumTiers["Expert"] = "Expert";
  EnumTiers["Mastermind"] = "Mastermind";
  EnumTiers["Visionary"] = "Visionary";
  EnumTiers["Genius"] = "Genius";
  EnumTiers["Virtuoso"] = "Virtuoso";
  EnumTiers["Luminary"] = "Luminary";
  EnumTiers["Prodigy"] = "Prodigy";
  EnumTiers["Oracle"] = "Oracle";
  EnumTiers["Sage"] = "Sage";
  EnumTiers["Philosopher"] = "Philosopher";
  EnumTiers["Mystic"] = "Mystic";
  EnumTiers["Transcendent"] = "Transcendent";
  EnumTiers["Ascendant"] = "Ascendant";
  EnumTiers["Paragon"] = "Paragon";
  EnumTiers["Archon"] = "Archon";
  EnumTiers["Enlightened"] = "Enlightened";
  EnumTiers["Omniscient"] = "Omniscient";
  EnumTiers["CosmicMind"] = "Cosmic Mind";
  EnumTiers["RealityWeaver"] = "Reality Weaver";
  EnumTiers["Singularity"] = "Singularity";
  EnumTiers["Absolute"] = "Absolute";
  EnumTiers["Infinite"] = "Infinite";
})(EnumTiers || (EnumTiers = {}));
const TIER_COLORS = {
  [EnumTiers.Adept]: {
    bgColor: "#F0F8FF",
    textColor: "#045D56"
  },
  [EnumTiers.Scholar]: {
    bgColor: "#ADD8E6",
    textColor: "#013220"
  },
  [EnumTiers.Savant]: {
    bgColor: "#E6E6FA",
    textColor: "#4B0082"
  },
  [EnumTiers.Expert]: {
    bgColor: "#D8BFD8",
    textColor: "#8B008B"
  },
  [EnumTiers.Mastermind]: {
    bgColor: "#DDA0DD",
    textColor: "#483D8B"
  },
  [EnumTiers.Visionary]: {
    bgColor: "#B0E0E6",
    textColor: "#002366"
  },
  [EnumTiers.Genius]: {
    bgColor: "#AFEEEE",
    textColor: "#004953"
  },
  [EnumTiers.Virtuoso]: {
    bgColor: "#00CED1",
    textColor: "#002D62"
  },
  [EnumTiers.Luminary]: {
    bgColor: "#98FB98",
    textColor: "#006400"
  },
  [EnumTiers.Prodigy]: {
    bgColor: "#FFFACD",
    textColor: "#556B2F"
  },
  [EnumTiers.Oracle]: {
    bgColor: "#FFDAB9",
    textColor: "#A0522D"
  },
  [EnumTiers.Sage]: {
    bgColor: "#FFC0CB",
    textColor: "#8B0000"
  },
  [EnumTiers.Philosopher]: {
    bgColor: "#D8BFD8",
    textColor: "#4A235A"
  },
  [EnumTiers.Mystic]: {
    bgColor: "#C71585",
    textColor: "#FFE4E1"
  },
  [EnumTiers.Transcendent]: {
    bgColor: "#4B0082",
    textColor: "#F0F8FF"
  },
  [EnumTiers.Ascendant]: {
    bgColor: "#F7D774",
    textColor: "#26314F"
  },
  [EnumTiers.Paragon]: {
    bgColor: "#8FE3CF",
    textColor: "#153E3A"
  },
  [EnumTiers.Archon]: {
    bgColor: "#A65D37",
    textColor: "#FFF4E6"
  },
  [EnumTiers.Enlightened]: {
    bgColor: "#FFF3B0",
    textColor: "#5B2C6F"
  },
  [EnumTiers.Omniscient]: {
    bgColor: "#62E8FF",
    textColor: "#082032"
  },
  [EnumTiers.CosmicMind]: {
    bgColor: "#24145F",
    textColor: "#E9D5FF"
  },
  [EnumTiers.RealityWeaver]: {
    bgColor: "#D946EF",
    textColor: "#FFF7FF"
  },
  [EnumTiers.Singularity]: {
    bgColor: "#09090B",
    textColor: "#67E8F9"
  },
  [EnumTiers.Absolute]: {
    bgColor: "#FFFDF5",
    textColor: "#7C4A03"
  },
  [EnumTiers.Infinite]: {
    bgColor: "#111827",
    textColor: "#FBBF24"
  }
};
const NO_DATA = "--";
const TIER_SCORE_RANGES = {
  [EnumTiers.Adept]: {
    minScore: -INF,
    maxScore: 249
  },
  [EnumTiers.Scholar]: {
    minScore: 250,
    maxScore: 499
  },
  [EnumTiers.Savant]: {
    minScore: 500,
    maxScore: 749
  },
  [EnumTiers.Expert]: {
    minScore: 750,
    maxScore: 999
  },
  [EnumTiers.Mastermind]: {
    minScore: 1000,
    maxScore: 1249
  },
  [EnumTiers.Visionary]: {
    minScore: 1250,
    maxScore: 1499
  },
  [EnumTiers.Genius]: {
    minScore: 1500,
    maxScore: 1749
  },
  [EnumTiers.Virtuoso]: {
    minScore: 1750,
    maxScore: 1999
  },
  [EnumTiers.Luminary]: {
    minScore: 2000,
    maxScore: 2249
  },
  [EnumTiers.Prodigy]: {
    minScore: 2250,
    maxScore: 2499
  },
  [EnumTiers.Oracle]: {
    minScore: 2500,
    maxScore: 2749
  },
  [EnumTiers.Sage]: {
    minScore: 2750,
    maxScore: 2999
  },
  [EnumTiers.Philosopher]: {
    minScore: 3000,
    maxScore: 3249
  },
  [EnumTiers.Mystic]: {
    minScore: 3250,
    maxScore: 3499
  },
  [EnumTiers.Transcendent]: {
    minScore: 3500,
    maxScore: 3750
  },
  [EnumTiers.Ascendant]: {
    minScore: 3750,
    maxScore: 4000
  },
  [EnumTiers.Paragon]: {
    minScore: 4000,
    maxScore: 4250
  },
  [EnumTiers.Archon]: {
    minScore: 4250,
    maxScore: 4500
  },
  [EnumTiers.Enlightened]: {
    minScore: 4500,
    maxScore: 4750
  },
  [EnumTiers.Omniscient]: {
    minScore: 4750,
    maxScore: 5000
  },
  [EnumTiers.CosmicMind]: {
    minScore: 5000,
    maxScore: 5250
  },
  [EnumTiers.RealityWeaver]: {
    minScore: 5250,
    maxScore: 5500
  },
  [EnumTiers.Singularity]: {
    minScore: 5500,
    maxScore: 5750
  },
  [EnumTiers.Absolute]: {
    minScore: 5750,
    maxScore: 6000
  },
  [EnumTiers.Infinite]: {
    minScore: 6000,
    maxScore: INF
  }
};
const TIER_SCORE_ADJUSTMENTS = {
  [EnumTiers.Adept]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Scholar]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Savant]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Expert]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Mastermind]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Visionary]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Genius]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Virtuoso]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Luminary]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Prodigy]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Oracle]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Sage]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Philosopher]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Mystic]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Transcendent]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Ascendant]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Paragon]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Archon]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Enlightened]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Omniscient]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.CosmicMind]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.RealityWeaver]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Singularity]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Absolute]: {
    increment: 10,
    decrement: 10
  },
  [EnumTiers.Infinite]: {
    increment: 10,
    decrement: 10
  }
};
const ORDERED_TIERS = Object.keys(TIER_SCORE_RANGES);
const ORDERED_QUESTION_TYPES = [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Distinction, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonNumerical, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonChronological, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Syllogism, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LinearArrangement, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CircularArrangement, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DSpatial, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DTemporal, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.GraphMatching, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Analogy, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Binary];
const TIERS_MATRIX = {
  0: [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  1: [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  2: [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
  3: [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
  4: [1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
  5: [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0],
  6: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  7: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  8: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  9: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  10: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  11: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  12: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  13: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  14: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  15: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  16: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  17: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  18: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  19: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  20: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  21: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  22: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  23: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  24: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
};

/***/ }),

/***/ 6825:
/*!*************************************************************!*\
  !*** ./src/app/syllogimous/constants/training.constants.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EnumTrainingCategory": () => (/* binding */ EnumTrainingCategory),
/* harmony export */   "TRAINING_CATEGORIES": () => (/* binding */ TRAINING_CATEGORIES),
/* harmony export */   "getTrainingCategory": () => (/* binding */ getTrainingCategory)
/* harmony export */ });
/* harmony import */ var _question_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./question.constants */ 6189);

var EnumTrainingCategory;
(function (EnumTrainingCategory) {
  EnumTrainingCategory["Mixed"] = "mixed";
  EnumTrainingCategory["Distinction"] = "distinction";
  EnumTrainingCategory["ComparisonTemporal"] = "comparison-temporal";
  EnumTrainingCategory["Spatial2D"] = "spatial-2d";
  EnumTrainingCategory["Spatial3D"] = "spatial-3d";
  EnumTrainingCategory["Arrangements"] = "arrangements";
  EnumTrainingCategory["FormalLogic"] = "formal-logic";
  EnumTrainingCategory["Structural"] = "structural";
  EnumTrainingCategory["PropositionalLogic"] = "propositional-logic";
  EnumTrainingCategory["TruthTables"] = "truth-tables";
  EnumTrainingCategory["ArgumentValidity"] = "argument-validity";
  EnumTrainingCategory["PredicateLogic"] = "predicate-logic";
  EnumTrainingCategory["ConstraintSatisfaction"] = "constraint-satisfaction";
  EnumTrainingCategory["SetLogic"] = "set-logic";
  EnumTrainingCategory["RelationProperties"] = "relation-properties";
  EnumTrainingCategory["ModalLogic"] = "modal-logic";
  EnumTrainingCategory["EpistemicLogic"] = "epistemic-logic";
  EnumTrainingCategory["CounterfactualLogic"] = "counterfactual-logic";
  EnumTrainingCategory["InconsistencyDetection"] = "inconsistency-detection";
  EnumTrainingCategory["CodeBreaking"] = "code-breaking";
  EnumTrainingCategory["StateMachines"] = "state-machines";
  EnumTrainingCategory["LogicalPlanning"] = "logical-planning";
  EnumTrainingCategory["TruthTellers"] = "truth-tellers";
  EnumTrainingCategory["Counterexamples"] = "counterexamples";
})(EnumTrainingCategory || (EnumTrainingCategory = {}));
const TRAINING_CATEGORIES = [{
  id: EnumTrainingCategory.Mixed,
  title: "Adaptive mixed training",
  shortTitle: "Mixed",
  description: "Rotates through every v4 reasoning family and gives extra practice to weaker types.",
  icon: "bi-shuffle",
  questionTypes: Object.values(_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType)
}, {
  id: EnumTrainingCategory.Distinction,
  title: "Train distinction",
  shortTitle: "Distinction",
  description: "Same/opposite relational frames for verbal flexibility.",
  icon: "bi-intersect",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Distinction]
}, {
  id: EnumTrainingCategory.ComparisonTemporal,
  title: "Train comparison + temporal",
  shortTitle: "Comparison + Temporal",
  description: "Numerical and chronological order, plus temporal 3D relations.",
  icon: "bi-arrow-left-right",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonNumerical, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonChronological, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DTemporal]
}, {
  id: EnumTrainingCategory.Spatial2D,
  title: "Train spatial 2D",
  shortTitle: "Spatial 2D",
  description: "Cardinal directions and multi-step two-dimensional maps.",
  icon: "bi-compass",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction]
}, {
  id: EnumTrainingCategory.Spatial3D,
  title: "Train spatial 3D",
  shortTitle: "Spatial 3D",
  description: "North/south/east/west reasoning across levels and time.",
  icon: "bi-box",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DSpatial, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DTemporal]
}, {
  id: EnumTrainingCategory.Arrangements,
  title: "Train arrangements",
  shortTitle: "Arrangements",
  description: "Linear and circular ordering, adjacency, distance, and position.",
  icon: "bi-diagram-3",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LinearArrangement, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CircularArrangement]
}, {
  id: EnumTrainingCategory.FormalLogic,
  title: "Train formal logic",
  shortTitle: "Formal Logic",
  description: "Classical syllogisms and compound binary reasoning.",
  icon: "bi-braces",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Syllogism, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Binary]
}, {
  id: EnumTrainingCategory.Structural,
  title: "Train structural reasoning",
  shortTitle: "Structural",
  description: "Graph matching and analogy across relational structures.",
  icon: "bi-bezier2",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.GraphMatching, _question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Analogy]
}, {
  id: EnumTrainingCategory.PropositionalLogic,
  title: "Train propositional logic",
  shortTitle: "Propositional",
  description: "AND, OR, NOT, implication, and biconditional with computed truth values.",
  icon: "bi-toggle-on",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PropositionalLogic]
}, {
  id: EnumTrainingCategory.TruthTables,
  title: "Train truth tables",
  shortTitle: "Truth Tables",
  description: "Classify formulas as tautologies, contradictions, or contingent statements.",
  icon: "bi-table",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTables]
}, {
  id: EnumTrainingCategory.ArgumentValidity,
  title: "Train argument validity",
  shortTitle: "Validity",
  description: "Test entailment across every model and expose tempting invalid inferences.",
  icon: "bi-check2-square",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ArgumentValidity]
}, {
  id: EnumTrainingCategory.PredicateLogic,
  title: "Train predicate logic",
  shortTitle: "Predicates",
  description: "Apply universal rules to individuals without reversing implications.",
  icon: "bi-people",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PredicateLogic]
}, {
  id: EnumTrainingCategory.ConstraintSatisfaction,
  title: "Train constraint solving",
  shortTitle: "Constraints",
  description: "Ordering and scheduling puzzles checked against every valid solution.",
  icon: "bi-calendar-check",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ConstraintSatisfaction]
}, {
  id: EnumTrainingCategory.SetLogic,
  title: "Train set logic",
  shortTitle: "Sets",
  description: "Subset chains and exact set entailments without converse assumptions.",
  icon: "bi-collection",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.SetLogic]
}, {
  id: EnumTrainingCategory.RelationProperties,
  title: "Train relation properties",
  shortTitle: "Relations",
  description: "Transitive and symmetric relation reasoning over changing structures.",
  icon: "bi-share",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.RelationProperties]
}, {
  id: EnumTrainingCategory.ModalLogic,
  title: "Train modal logic",
  shortTitle: "Modal",
  description: "Necessary and possible truth across explicit accessible worlds.",
  icon: "bi-globe2",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ModalLogic]
}, {
  id: EnumTrainingCategory.EpistemicLogic,
  title: "Train epistemic logic",
  shortTitle: "Knowledge",
  description: "Decide what an agent can know from observations and remaining possibilities.",
  icon: "bi-eye",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.EpistemicLogic]
}, {
  id: EnumTrainingCategory.CounterfactualLogic,
  title: "Train counterfactuals",
  shortTitle: "Counterfactuals",
  description: "Intervene on causes, keep background facts fixed, and recompute effects.",
  icon: "bi-signpost-split",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CounterfactualLogic]
}, {
  id: EnumTrainingCategory.InconsistencyDetection,
  title: "Train inconsistency detection",
  shortTitle: "Consistency",
  description: "Find whether all constraints can be true together under any assignment.",
  icon: "bi-exclamation-diamond",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.InconsistencyDetection]
}, {
  id: EnumTrainingCategory.CodeBreaking,
  title: "Train logical code breaking",
  shortTitle: "Code Breaking",
  description: "Mastermind-style exact and misplaced clues solved by candidate elimination.",
  icon: "bi-lock",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CodeBreaking]
}, {
  id: EnumTrainingCategory.StateMachines,
  title: "Train state machines",
  shortTitle: "State Machines",
  description: "Follow deterministic transitions through increasingly long input sequences.",
  icon: "bi-diagram-2",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.StateMachines]
}, {
  id: EnumTrainingCategory.LogicalPlanning,
  title: "Train logical planning",
  shortTitle: "Planning",
  description: "Test whether a goal is reachable under action preconditions and step limits.",
  icon: "bi-map",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LogicalPlanning]
}, {
  id: EnumTrainingCategory.TruthTellers,
  title: "Train truth-tellers and liars",
  shortTitle: "Truth & Lies",
  description: "Enumerate consistent truth assignments under exact-count and self-referential statements.",
  icon: "bi-chat-quote",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTellers]
}, {
  id: EnumTrainingCategory.Counterexamples,
  title: "Train counterexamples",
  shortTitle: "Counterexamples",
  description: "Test concrete models that make all premises true while making the conclusion false.",
  icon: "bi-search",
  questionTypes: [_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Counterexamples]
}];
function getTrainingCategory(id) {
  return TRAINING_CATEGORIES.find(category => category.id === id);
}

/***/ }),

/***/ 2631:
/*!*******************************************************!*\
  !*** ./src/app/syllogimous/models/question.models.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Question": () => (/* binding */ Question)
/* harmony export */ });
class Question {
  constructor(type) {
    this.isValid = false;
    this.premises = [];
    this.conclusion = "";
    this.createdAt = new Date().getTime();
    this.answeredAt = new Date().getTime();
    this.negations = 0;
    this.metaRelations = 0;
    this.timerTypeOnAnswer = "0";
    this.userScore = 0;
    this.playgroundMode = false;
    this.reviewMode = false;
    this.explanationSteps = [];
    this.logicComplexity = 1;
    this.reviewStage = 0;
    this.reviewDueAt = 0;
    // Technical fields
    this.rule = "";
    this.bucket = [];
    this.buckets = [];
    this.coords = [];
    this.coords3D = [];
    this.graphPremises = [];
    this.graphConclusion = [];
    this.scalarValues = {};
    this.type = type;
  }
}

/***/ }),

/***/ 5003:
/*!*******************************************************!*\
  !*** ./src/app/syllogimous/models/settings.models.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DEFAULT_STIMULUS_PREFERENCES": () => (/* binding */ DEFAULT_STIMULUS_PREFERENCES),
/* harmony export */   "QuestionSettings": () => (/* binding */ QuestionSettings),
/* harmony export */   "Settings": () => (/* binding */ Settings),
/* harmony export */   "areSettingsInvalid": () => (/* binding */ areSettingsInvalid),
/* harmony export */   "canGenerateQuestion": () => (/* binding */ canGenerateQuestion)
/* harmony export */ });
/* harmony import */ var src_app_utils_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/utils/json */ 4037);
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../constants/question.constants */ 6189);
/* harmony import */ var _constants_settings_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../constants/settings.constants */ 8266);
/* harmony import */ var _utils_question_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/question.utils */ 8251);




const DEFAULT_STIMULUS_PREFERENCES = {
  tlbcCodes: true,
  garbageWords: true,
  meaningfulNouns: true,
  meaningfulAdjectives: true,
  emoji: true,
  abstractSymbols: true
};
const getNumOfEnabledQuestions = (settings, basicQuestionFilter) => {
  return Object.values(settings.question).filter(qs => qs.basic === basicQuestionFilter).reduce((a, c) => a + (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_3__.b2n)(c.enabled), 0);
};
const getNumOfEnabledOperators = settings => {
  return Object.values(settings.enabled.binary).reduce((a, c) => a + (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_3__.b2n)(c), 0);
};
function canGenerateQuestion(questionType, numOfPremises, settings) {
  const enoughPremises = numOfPremises >= settings.question[questionType].minNumOfPremises;
  if (settings.question[questionType].basic || questionType === _constants_question_constants__WEBPACK_IMPORTED_MODULE_1__.EnumQuestionType.GraphMatching) {
    return enoughPremises;
  }
  return enoughPremises && getNumOfEnabledQuestions(settings, true) >= 2;
}
function areSettingsInvalid(settings) {
  const numOfEnabledBasicQuestions = getNumOfEnabledQuestions(settings, true);
  const numOfEnabledQuestions = numOfEnabledBasicQuestions + getNumOfEnabledQuestions(settings, false);
  const numOfEnabledOperators = getNumOfEnabledOperators(settings);
  const isAnalogyEnabled = settings.question[_constants_question_constants__WEBPACK_IMPORTED_MODULE_1__.EnumQuestionType.Analogy].enabled;
  const isBinaryEnabled = settings.question[_constants_question_constants__WEBPACK_IMPORTED_MODULE_1__.EnumQuestionType.Binary].enabled;
  if (numOfEnabledQuestions < 1) {
    return "You need at least one question type";
  }
  if ((isAnalogyEnabled || isBinaryEnabled) && numOfEnabledBasicQuestions < 2) {
    return "Analogy/binary type of questions need at least two other basic question types";
  }
  if (isBinaryEnabled && numOfEnabledOperators < 2) {
    return "Binary needs at least two operators";
  }
  return null;
}
class QuestionSettings {
  constructor(params) {
    this.minNumOfPremises = params.minNumOfPremises;
    this.maxNumOfPremises = params.maxNumOfPremises;
    this.basic = params.basic;
    this.group = params.group;
    // Some props are immutable because they are user for validation
    this.freezeProp("minNumOfPremises");
    this.freezeProp("maxNumOfPremises");
    this.freezeProp("basic");
    this.freezeProp("group");
    this.enabled = params.enabled;
    this.setNumOfPremises(params.numOfPremises || params.minNumOfPremises);
  }
  freezeProp(prop) {
    Object.defineProperty(this, prop, {
      configurable: false,
      writable: false
    });
  }
  setNumOfPremises(numOfPremises) {
    this.numOfPremises = this.clampNumOfPremises(numOfPremises);
  }
  getNumOfPremises() {
    return this.numOfPremises;
  }
  clampNumOfPremises(numOfPremises) {
    return Math.max(this.minNumOfPremises, Math.min(this.maxNumOfPremises, numOfPremises));
  }
}
class Settings {
  constructor(settings) {
    this.configSettings = settings;
    this.enabled = settings?.enabled || (0,src_app_utils_json__WEBPACK_IMPORTED_MODULE_0__.jsonCopy)(_constants_settings_constants__WEBPACK_IMPORTED_MODULE_2__.DEFAULT_ENABLED_FLAGS);
    this.stimuli = {
      ...DEFAULT_STIMULUS_PREFERENCES,
      ...(settings?.stimuli || {})
    };
    this.connectionBranching = settings?.connectionBranching ?? true;
    this.backtracking180 = settings?.backtracking180 ?? true;
    this.visualNoise = settings?.visualNoise ?? false;
    for (const type of Object.values(_constants_question_constants__WEBPACK_IMPORTED_MODULE_1__.EnumQuestionType)) {
      this.initQuestionSettings(type);
    }
  }
  initQuestionSettings(type) {
    if (!this.question) {
      this.question = {};
    }
    this.question[type] = new QuestionSettings(
    // @ts-ignore
    this.configSettings?.question[type] || _constants_settings_constants__WEBPACK_IMPORTED_MODULE_2__.QUESTION_TYPE_SETTING_PARAMS[type]);
  }
  setEnable(prop, value) {
    this.enabled[prop] = value;
    return this;
  }
  setQuestionSettings(type, enabled, numOfPremises) {
    this.question[type].enabled = enabled;
    this.question[type].setNumOfPremises(numOfPremises);
    return this;
  }
}

/***/ }),

/***/ 5006:
/*!****************************************************!*\
  !*** ./src/app/syllogimous/models/stats.models.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TypeBasedStats": () => (/* binding */ TypeBasedStats),
/* harmony export */   "TypeBasedStatsInner": () => (/* binding */ TypeBasedStatsInner),
/* harmony export */   "TypeBasedStatsInner2": () => (/* binding */ TypeBasedStatsInner2)
/* harmony export */ });
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../constants/question.constants */ 6189);

class TypeBasedStats {
  constructor() {
    for (const type of Object.values(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType)) {
      this[type] = new TypeBasedStatsInner(type);
    }
  }
}
class TypeBasedStatsInner {
  constructor(type) {
    this.completed = 0;
    this.accuracy = 0;
    this.stats = {
      "2": new TypeBasedStatsInner2(),
      "3": new TypeBasedStatsInner2(),
      "4": new TypeBasedStatsInner2(),
      "5": new TypeBasedStatsInner2(),
      "6+": new TypeBasedStatsInner2()
    };
    this.type = type;
  }
}
class TypeBasedStatsInner2 {
  constructor() {
    this.sum = 0;
    this.count = 0;
    this.fastest = 0;
    this.slowest = 0;
    this.correct = 0;
    this.incorrect = 0;
    this.timeout = 0;
    this.last10Sum = 0;
    this.last10Count = 0;
    this.last10Fastest = 0;
    this.last10Slowest = 0;
    this.last10Correct = 0;
    this.last10Incorrect = 0;
    this.last10Timeout = 0;
  }
}

/***/ }),

/***/ 7089:
/*!******************************************************************!*\
  !*** ./src/app/syllogimous/pages/feedback/feedback.component.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FeedbackComponent": () => (/* binding */ FeedbackComponent)
/* harmony export */ });
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);
/* harmony import */ var _components_progress_and_performance_progress_and_performance_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/progress-and-performance/progress-and-performance.component */ 170);







function FeedbackComponent_app_progress_and_performance_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "app-progress-and-performance", 14);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("feedbackPage", true)("playgroundMode", ctx_r0.sylSrv.settings === ctx_r0.sylSrv.playgroundSettings);
  }
}
function FeedbackComponent_div_9_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate2"](" ", ctx_r4.reviewPending, " ", ctx_r4.reviewPending === 1 ? "mistake" : "mistakes", " ready to review ");
  }
}
function FeedbackComponent_div_9_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](0, "No more reviews due now");
  }
}
function FeedbackComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, FeedbackComponent_div_9_ng_container_1_Template, 2, 2, "ng-container", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, FeedbackComponent_div_9_ng_template_2_Template, 1, 0, "ng-template", null, 17, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵreference"](3);
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r1.reviewPending)("ngIfElse", _r5);
  }
}
function FeedbackComponent_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function FeedbackComponent_button_10_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r8);
      const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r7.showReviewExplanation = !ctx_r7.showReviewExplanation);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "i", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r2.showReviewExplanation ? "Hide explanation" : "Review explanation", " ");
  }
}
function FeedbackComponent_section_11_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" Likely error: ", ctx_r9.sylSrv.question.errorCategory, " ");
  }
}
function FeedbackComponent_section_11_li_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "li", 25);
  }
  if (rf & 2) {
    const step_r11 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("innerHTML", step_r11, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeHtml"]);
  }
}
function FeedbackComponent_section_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "section", 20)(1, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](2, "i", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3, " Why?");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](4, FeedbackComponent_section_11_div_4_Template, 2, 1, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "ol");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](6, FeedbackComponent_section_11_li_6_Template, 1, 1, "li", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r3.sylSrv.question.errorCategory);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx_r3.sylSrv.question.explanationSteps);
  }
}
class FeedbackComponent {
  constructor(sylSrv, router) {
    this.sylSrv = sylSrv;
    this.router = router;
    this.EnumScreens = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumScreens;
    this.showReviewExplanation = false;
  }
  get reviewPending() {
    return this.sylSrv.getReviewQueueCount();
  }
  get timedOut() {
    return this.sylSrv.question.userAnswer === undefined;
  }
  get answeredCorrectly() {
    return !this.timedOut && this.sylSrv.question.userAnswer === this.sylSrv.question.isValid;
  }
  get feedbackClass() {
    if (this.timedOut) return "feedback-timeout";
    return this.answeredCorrectly ? "feedback-correct" : "feedback-incorrect";
  }
  goToStart() {
    this.sylSrv.exitReviewMode();
    this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumScreens.Start]);
  }
  continueTraining() {
    if (this.sylSrv.reviewMode && !this.reviewPending) {
      this.goToStart();
      return;
    }
    this.sylSrv.play();
  }
  static {
    this.ɵfac = function FeedbackComponent_Factory(t) {
      return new (t || FeedbackComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__.SyllogimousService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: FeedbackComponent,
      selectors: [["app-feedback"]],
      decls: 21,
      vars: 14,
      consts: [["body", "", 1, "feedback-page", 3, "ngClass"], [3, "feedbackPage", "playgroundMode", 4, "ngIf"], [1, "feedback-wrap"], [1, "text-center", "feedback-result"], [1, "fs-1", "fw-bold", "text-uppercase"], [1, "fw-semibold"], ["class", "mt-2 fw-semibold", 4, "ngIf"], ["class", "btn btn-sm btn-outline-dark", 3, "click", 4, "ngIf"], ["class", "explanation-panel", "aria-live", "polite", 4, "ngIf"], ["footer", "", 1, "playcard-toolbar"], [1, "btn", "btn-outline-primary", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "btn", "btn-primary", 3, "click"], [1, "bi"], [3, "feedbackPage", "playgroundMode"], [1, "mt-2", "fw-semibold"], [4, "ngIf", "ngIfElse"], ["reviewComplete", ""], [1, "btn", "btn-sm", "btn-outline-dark", 3, "click"], [1, "bi", "bi-lightbulb"], ["aria-live", "polite", 1, "explanation-panel"], [1, "explanation-title"], ["class", "error-tag", 4, "ngIf"], [3, "innerHTML", 4, "ngFor", "ngForOf"], [1, "error-tag"], [3, "innerHTML"]],
      template: function FeedbackComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "app-card")(1, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, FeedbackComponent_app_progress_and_performance_2_Template, 1, 2, "app-progress-and-performance", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 2)(4, "div", 3)(5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](9, FeedbackComponent_div_9_Template, 4, 2, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](10, FeedbackComponent_button_10_Template, 3, 1, "button", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](11, FeedbackComponent_section_11_Template, 7, 2, "section", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "div", 9)(13, "div")(14, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function FeedbackComponent_Template_button_click_14_listener() {
            return ctx.goToStart();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](15, "i", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](16, " Start ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](17, "div")(18, "button", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function FeedbackComponent_Template_button_click_18_listener() {
            return ctx.continueTraining();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](19);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](20, "i", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngClass", ctx.feedbackClass);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.sylSrv.reviewMode);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx.timedOut ? "Timeout" : ctx.answeredCorrectly ? "Correct" : "Incorrect", " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"]("Correct answer: ", ctx.sylSrv.question.isValid ? "True" : "False", "");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.sylSrv.reviewMode);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.sylSrv.reviewMode && ctx.answeredCorrectly);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.timedOut || !ctx.answeredCorrectly || ctx.sylSrv.reviewMode && ctx.showReviewExplanation);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx.sylSrv.reviewMode ? ctx.reviewPending ? "Next review" : "Finish review" : "Play", " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("bi-arrow-repeat", ctx.sylSrv.reviewMode && ctx.reviewPending)("bi-check-lg", ctx.sylSrv.reviewMode && !ctx.reviewPending)("bi-play-fill", !ctx.sylSrv.reviewMode);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _components_card_card_component__WEBPACK_IMPORTED_MODULE_2__.CardComponent, _components_progress_and_performance_progress_and_performance_component__WEBPACK_IMPORTED_MODULE_3__.DailyProgressComponent],
      styles: ["[_nghost-%COMP%]     .playcard-body {\n    padding: 0;\n}\n\n.feedback-page[_ngcontent-%COMP%] {\n    align-self: stretch;\n    justify-self: stretch;\n    width: 100%;\n    height: 100%;\n    min-height: 100%;\n    display: flex;\n    flex-direction: column;\n    overflow: auto;\n}\n\n.feedback-wrap[_ngcontent-%COMP%] {\n    flex: 1 0 auto;\n    min-height: 100%;\n    padding: 2rem clamp(1rem, 4vw, 3rem);\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 1.5rem;\n}\n\n.feedback-result[_ngcontent-%COMP%] { flex: 0 0 auto; }\n.feedback-correct[_ngcontent-%COMP%] { background: #D4EDDA; color: #155724; }\n.feedback-incorrect[_ngcontent-%COMP%] { background: #F8D7DA; color: #721C24; }\n.feedback-timeout[_ngcontent-%COMP%] { background: #E0E0E0; color: #424242; }\n\n.explanation-panel[_ngcontent-%COMP%] {\n    width: min(760px, 100%);\n    padding: 1rem 1.25rem;\n    border: 2px solid currentColor;\n    border-radius: 18px;\n    background: rgba(255, 255, 255, .88);\n    color: #202124;\n    box-shadow: 4px 5px 0 rgba(0, 0, 0, .16);\n}\n\n.explanation-title[_ngcontent-%COMP%] { font-size: 1.35rem; font-weight: 800; margin-bottom: .5rem; }\n.explanation-panel[_ngcontent-%COMP%]   ol[_ngcontent-%COMP%] { margin: .8rem 0 0; padding-left: 1.35rem; }\n.explanation-panel[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]    + li[_ngcontent-%COMP%] { margin-top: .55rem; }\n.error-tag[_ngcontent-%COMP%] { display: inline-block; padding: .25rem .65rem; border-radius: 999px; background: #fff1a8; font-size: .9rem; font-weight: 700; }"]
    });
  }
}

/***/ }),

/***/ 848:
/*!**********************************************************!*\
  !*** ./src/app/syllogimous/pages/game/game.component.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "GameComponent": () => (/* binding */ GameComponent)
/* harmony export */ });
/* harmony import */ var C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 5861);
/* harmony import */ var _constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../constants/local-storage.constants */ 6376);
/* harmony import */ var _settings_modal_timer_settings_modal_timer_settings_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../settings/modal-timer-settings/modal-timer-settings.component */ 3135);
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _services_game_timer_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/game-timer.service */ 6002);
/* harmony import */ var _services_stats_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/stats.service */ 1750);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/forms */ 4006);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);













function GameComponent_ng_template_0_ng_container_0_div_1_div_1_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "div", 37);
  }
  if (rf & 2) {
    const instruction_r25 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", instruction_r25, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);
  }
}
function GameComponent_ng_template_0_ng_container_0_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div")(1, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, "Instructions");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, GameComponent_ng_template_0_ng_container_0_div_1_div_1_div_4_Template, 1, 1, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const info_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2).ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", info_r20.instructions);
  }
}
function GameComponent_ng_template_0_ng_container_0_div_1_div_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "div", 37);
  }
  if (rf & 2) {
    const note_r28 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", note_r28, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);
  }
}
function GameComponent_ng_template_0_ng_container_0_div_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, GameComponent_ng_template_0_ng_container_0_div_1_div_2_div_1_Template, 1, 1, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const info_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2).ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", info_r20.notes);
  }
}
function GameComponent_ng_template_0_ng_container_0_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, GameComponent_ng_template_0_ng_container_0_div_1_div_1_Template, 5, 1, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](2, GameComponent_ng_template_0_ng_container_0_div_1_div_2_Template, 2, 1, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const info_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", info_r20.instructions == null ? null : info_r20.instructions.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", info_r20.notes == null ? null : info_r20.notes.length);
  }
}
function GameComponent_ng_template_0_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, GameComponent_ng_template_0_ng_container_0_div_1_Template, 3, 2, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const info_r20 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", (info_r20.instructions == null ? null : info_r20.instructions.length) || (info_r20.notes == null ? null : info_r20.notes.length));
  }
}
const _c0 = function (a0, a1) {
  return {
    instructions: a0,
    notes: a1
  };
};
function GameComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, GameComponent_ng_template_0_ng_container_0_Template, 2, 1, "ng-container", 19);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpureFunction2"](1, _c0, ctx_r1.sylSrv.question.instructions, ctx_r1.sylSrv.question.notes));
  }
}
function GameComponent_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate2"](" ", ctx_r2.sylSrv.activeTrainingCategory.shortTitle, " \u00B7 ", ctx_r2.sessionRemainingLabel, " ");
  }
}
function GameComponent_option_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const seconds_r31 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", seconds_r31);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", seconds_r31, " s");
  }
}
function GameComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "i", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, " Mistake review: answer correctly to master this problem ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function GameComponent_ngb_progressbar_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ngb-progressbar", 42)(1, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", 100 * ctx_r5.gameTimerService.remainingSeconds / ctx_r5.timerTimeSeconds);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", ctx_r5.gameTimerService.remainingSeconds, " s");
  }
}
function GameComponent_36_ng_template_0_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainer"](0);
  }
}
function GameComponent_36_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, GameComponent_36_ng_template_0_ng_container_1_Template, 1, 0, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    const _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngTemplateOutlet", _r0);
  }
}
function GameComponent_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, GameComponent_36_ng_template_0_Template, 2, 1, "ng-template", 44);
  }
}
function GameComponent_37_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 45)(1, "div")(2, "small", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    const last_r36 = ctx_r38.last;
    const i_r35 = ctx_r38.index;
    const p_r34 = ctx_r38.$implicit;
    const ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](last_r36 ? "Last premise" : "Premise " + (i_r35 + 1));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", ctx_r37.displayPremise(p_r34), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);
  }
}
function GameComponent_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, GameComponent_37_ng_template_0_Template, 5, 2, "ng-template", 44);
  }
}
function GameComponent_ng_container_38_1_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 45)(1, "div")(2, "small", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    const last_r42 = ctx_r44.last;
    const i_r41 = ctx_r44.index;
    const c_r40 = ctx_r44.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](last_r42 ? "Last conclusion" : "Conclusion " + (i_r41 + 1));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", c_r40, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);
  }
}
function GameComponent_ng_container_38_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, GameComponent_ng_container_38_1_ng_template_0_Template, 5, 2, "ng-template", 44);
  }
}
function GameComponent_ng_container_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, GameComponent_ng_container_38_1_Template, 1, 0, null, 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r9.sylSrv.question.conclusion);
  }
}
function GameComponent_ng_template_39_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 45)(1, "div")(2, "small", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, "Conclusion");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", ctx_r45.sylSrv.question.conclusion, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);
  }
}
function GameComponent_ng_template_39_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, GameComponent_ng_template_39_ng_template_0_Template, 5, 1, "ng-template", 44);
  }
}
function GameComponent_ng_container_49_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainer"](0);
  }
}
function GameComponent_div_53_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 49)(1, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](3, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const p_r48 = ctx.$implicit;
    const i_r49 = ctx.index;
    const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](i_r49 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", ctx_r47.displayPremise(p_r48), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);
  }
}
function GameComponent_div_53_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, GameComponent_div_53_div_1_Template, 4, 2, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const premises_r46 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", premises_r46);
  }
}
function GameComponent_div_54_div_3_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "div", 37);
  }
  if (rf & 2) {
    const c_r53 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", c_r53, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);
  }
}
function GameComponent_div_54_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, GameComponent_div_54_div_3_div_1_Template, 1, 1, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const conclusions_r51 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", conclusions_r51);
  }
}
function GameComponent_div_54_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div")(1, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, "Conclusion");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](3, GameComponent_div_54_div_3_Template, 2, 1, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r14.sylSrv.question.conclusion);
  }
}
function GameComponent_ng_template_55_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div")(1, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, "Conclusion");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](3, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", ctx_r16.sylSrv.question.conclusion, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);
  }
}
function GameComponent_button_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r55 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function GameComponent_button_58_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r55);
      const ctx_r54 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r54.answer(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "True");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function GameComponent_button_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r57 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function GameComponent_button_61_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r57);
      const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r56.answer(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "True");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
const _c1 = function (a0) {
  return {
    width: a0
  };
};
const _c2 = function () {
  return [15, 20, 30, 45, 60, 90, 120];
};
class GameComponent {
  constructor(sylSrv, gameTimerService, statsService, router) {
    var _this = this;
    this.sylSrv = sylSrv;
    this.gameTimerService = gameTimerService;
    this.statsService = statsService;
    this.router = router;
    this.Array = Array;
    this.timerTimeSeconds = 0;
    this.trueButtonToTheRight = false;
    this.submitted = false;
    this.destroyed = false;
    this.kickTimer = /*#__PURE__*/(0,C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const expired = yield _this.gameTimerService.start(_this.timerTimeSeconds);
      if (!expired || _this.destroyed || _this.submitted) return;
      _this.submitted = true;
      _this.sylSrv.checkQuestion();
    });
    this.timerType = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_TIMER) || '0';
    this.gameMode = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_GAME_MODE) || '0';
    this.trueButtonToTheRight = Math.random() > 0.5;
    if (this.sylSrv.question.conclusion === "!") {
      this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_3__.EnumScreens.Start]);
    }
  }
  ngOnInit() {
    switch (this.timerType) {
      case '1':
        {
          console.log("Custom timer");
          const customTimers = JSON.parse(localStorage.getItem(_settings_modal_timer_settings_modal_timer_settings_component__WEBPACK_IMPORTED_MODULE_2__.LS_CUSTOM_TIMERS_KEY) || "{}");
          this.timerTimeSeconds = customTimers[this.sylSrv.question.type] || 90;
          this.kickTimer();
          break;
        }
      case '3':
        {
          this.timerTimeSeconds = Number(localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_FIXED_TIMER_SECONDS)) || 30;
          this.kickTimer();
          break;
        }
      case '2':
        {
          console.log("Adaptive timer");
          const correctRate = 0.5;
          const incorrectRate = 1;
          const timeoutRate = 1.5;
          const newLevelBonus = 15;
          const negationBonus = 3;
          const metaRelationBonus = 4;
          this.timerTimeSeconds = 90;
          const questionType = this.sylSrv.question.type;
          const questionPremises = this.sylSrv.question.premises.length;
          const {
            typeBasedStats
          } = this.statsService.calcStats(this.timerType);
          const tbs = typeBasedStats[questionType];
          if (tbs?.stats) {
            const prevStats = tbs.stats[questionPremises - 1];
            const currStats = tbs.stats[questionPremises];
            let avgTimeToRespond = this.timerTimeSeconds;
            if (currStats && currStats.count > 2) {
              avgTimeToRespond = currStats.last10Sum / 1000 / (currStats.last10Count || 1);
              avgTimeToRespond -= correctRate * currStats.last10Correct;
              avgTimeToRespond += incorrectRate * currStats.last10Incorrect;
              avgTimeToRespond += timeoutRate * currStats.last10Timeout;
            } else if (prevStats && prevStats.count > 2) {
              avgTimeToRespond = prevStats.last10Sum / 1000 / (prevStats.last10Count || 1);
              avgTimeToRespond -= correctRate * prevStats.last10Correct;
              avgTimeToRespond += incorrectRate * prevStats.last10Incorrect;
              avgTimeToRespond += timeoutRate * prevStats.last10Timeout;
              avgTimeToRespond += newLevelBonus; // Bonus for the new level
            }

            avgTimeToRespond += negationBonus * this.sylSrv.question.negations;
            avgTimeToRespond += metaRelationBonus * this.sylSrv.question.metaRelations;
            this.timerTimeSeconds = Math.floor(Math.max(0, avgTimeToRespond));
          }
          this.kickTimer();
          break;
        }
      default:
        {
          console.log("No timer");
        }
    }
  }
  get sessionRemainingLabel() {
    const seconds = Math.ceil(this.sylSrv.trainingService.getRemainingMs() / 1000);
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
  }
  get visualNoise() {
    return this.sylSrv.settings.visualNoise;
  }
  get quickTimerValue() {
    return this.timerType === '0' ? '0' : String(this.timerTimeSeconds);
  }
  displayPremise(premise) {
    return premise.replace(/^Premise\s+\d+\s*:\s*/i, "");
  }
  answer(value) {
    if (this.submitted) return;
    this.submitted = true;
    this.gameTimerService.stop();
    this.sylSrv.checkQuestion(value);
  }
  setQuickTimer(seconds) {
    this.gameTimerService.stop();
    const parsed = Number(seconds);
    if (!parsed) {
      this.timerType = '0';
      this.timerTimeSeconds = 0;
      localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_TIMER, '0');
      return;
    }
    this.timerType = '3';
    this.timerTimeSeconds = parsed;
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_TIMER, '3');
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_FIXED_TIMER_SECONDS, String(parsed));
    this.kickTimer();
  }
  setReadingMode(mode) {
    this.gameMode = mode;
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_GAME_MODE, mode);
  }
  ngOnDestroy() {
    this.destroyed = true;
    this.gameTimerService.stop();
  }
  static {
    this.ɵfac = function GameComponent_Factory(t) {
      return new (t || GameComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_4__.SyllogimousService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_services_game_timer_service__WEBPACK_IMPORTED_MODULE_5__.GameTimerService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_services_stats_service__WEBPACK_IMPORTED_MODULE_6__.StatsService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
      type: GameComponent,
      selectors: [["app-game"]],
      decls: 62,
      vars: 38,
      consts: [["questionInstructionsAndNotes", ""], ["body", "", 1, "battlefield", 3, "ngStyle"], [1, "game-options"], [1, "d-flex", "flex-wrap", "align-items-center", "gap-2"], [1, "badge", "rounded-pill", "bg-primary"], ["class", "badge rounded-pill bg-warning text-dark", 4, "ngIf"], ["for", "quick-timer", 1, "small", "text-muted"], ["id", "quick-timer", 1, "form-select", "form-select-sm", "compact-select", 3, "ngModel", "ngModelChange"], [3, "value"], [3, "value", 4, "ngFor", "ngForOf"], ["role", "group", "aria-label", "Reading mode", 1, "btn-group", "btn-group-sm"], ["type", "button", 1, "btn", 3, "click"], ["class", "alert alert-warning py-2 px-3 mb-3 text-center", 4, "ngIf"], [1, "attention-cue"], [1, "bi", "bi-arrow-right"], [1, "timerbar-wrap"], ["class", "timerbar", "type", "success", 3, "value", 4, "ngIf"], [2, "border", "0", "box-shadow", "none", 3, "interval", "showNavigationArrows", "showNavigationIndicators"], ["carousel", ""], [4, "ngIf"], [4, "ngFor", "ngForOf"], [4, "ngIf", "ngIfElse"], ["conclusionsIsStringCarouselTemplate", ""], [1, "flex-between", "p-3", 2, "position", "absolute", "left", "0", "bottom", "0", "width", "100%"], [1, "btn", "border-0", 2, "box-shadow", "none", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "d-grid", "gap-4"], [4, "ngTemplateOutlet"], [1, "small", "text-muted"], ["class", "premises", 4, "ngIf"], ["conclusionIsStringTemplate", ""], ["footer", "", 1, "d-flex", "gap-3", "justify-content-center"], ["class", "btn btn-lg btn-success col-md-3 col-4", 3, "click", 4, "ngIf"], [1, "btn", "btn-lg", "btn-danger", "col-md-3", "col-4", 3, "click"], ["class", "notes", 4, "ngIf"], [1, "instructions"], [3, "innerHTML", 4, "ngFor", "ngForOf"], [3, "innerHTML"], [1, "notes"], [1, "badge", "rounded-pill", "bg-warning", "text-dark"], [1, "alert", "alert-warning", "py-2", "px-3", "mb-3", "text-center"], [1, "bi", "bi-arrow-repeat", "me-1"], ["type", "success", 1, "timerbar", 3, "value"], [1, "me-2"], ["ngbSlide", ""], [2, "display", "grid", "place-items", "center"], [1, "text-muted"], [1, "premises"], ["class", "premise-line", 4, "ngFor", "ngForOf"], [1, "premise-line"], [1, "premise-index"], ["class", "conclusions", 4, "ngIf"], [1, "conclusions"], [1, "btn", "btn-lg", "btn-success", "col-md-3", "col-4", 3, "click"]],
      template: function GameComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r58 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, GameComponent_ng_template_0_Template, 1, 4, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "app-card")(3, "div", 1)(4, "div", 2)(5, "div", 3)(6, "span", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](8, GameComponent_span_8_Template, 2, 2, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "div", 3)(10, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11, "Timer");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "select", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngModelChange", function GameComponent_Template_select_ngModelChange_12_listener($event) {
            return ctx.setQuickTimer($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "option", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](14, "Off");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](15, GameComponent_option_15_Template, 2, 2, "option", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "div", 10)(17, "button", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function GameComponent_Template_button_click_17_listener() {
            return ctx.setReadingMode("0");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](18, "All");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](19, "button", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function GameComponent_Template_button_click_19_listener() {
            return ctx.setReadingMode("1");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](20, "Focus");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](21, GameComponent_div_21_Template, 3, 0, "div", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](22, "div", 13)(23, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](24, "1. Read");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](25, "i", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](26, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](27, "2. Map relations");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](28, "i", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](29, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](30, "3. Judge the conclusion");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](31, "div", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](32, GameComponent_ngb_progressbar_32_Template, 3, 2, "ngb-progressbar", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](33, "div")(34, "ngb-carousel", 17, 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](36, GameComponent_36_Template, 1, 0, null, 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](37, GameComponent_37_Template, 1, 0, null, 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](38, GameComponent_ng_container_38_Template, 2, 1, "ng-container", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](39, GameComponent_ng_template_39_Template, 1, 0, "ng-template", null, 22, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](41, "div", 23)(42, "button", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function GameComponent_Template_button_click_42_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r58);
            const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](35);
            return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](_r6.prev());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](43, "i", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](44, " Prev");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](45, "button", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function GameComponent_Template_button_click_45_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r58);
            const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](35);
            return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](_r6.next());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](46, "Next ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](47, "i", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](48, "div", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](49, GameComponent_ng_container_49_Template, 1, 0, "ng-container", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](50, "div")(51, "div", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](52, "Premises");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](53, GameComponent_div_53_Template, 2, 1, "div", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](54, GameComponent_div_54_Template, 4, 1, "div", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](55, GameComponent_ng_template_55_Template, 4, 1, "ng-template", null, 30, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](57, "div", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](58, GameComponent_button_58_Template, 2, 0, "button", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](59, "button", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function GameComponent_Template_button_click_59_listener() {
            return ctx.answer(false);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](60, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](61, GameComponent_button_61_Template, 2, 0, "button", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          const _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](1);
          const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](40);
          const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](56);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("visual-noise", ctx.visualNoise);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngStyle", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpureFunction1"](35, _c1, ctx.gameMode === "1" ? "100%" : "auto"));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.sylSrv.question.type);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.sylSrv.activeTrainingCategory);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngModel", ctx.quickTimerValue);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpureFunction0"](37, _c2));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("btn-primary", ctx.gameMode === "0")("btn-outline-primary", ctx.gameMode !== "0");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("btn-primary", ctx.gameMode === "1")("btn-outline-primary", ctx.gameMode !== "1");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.sylSrv.reviewMode);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.timerType !== "0");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("d-none", ctx.gameMode !== "1");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("interval", 999999999)("showNavigationArrows", false)("showNavigationIndicators", false);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", (ctx.sylSrv.question.instructions == null ? null : ctx.sylSrv.question.instructions.length) || (ctx.sylSrv.question.notes == null ? null : ctx.sylSrv.question.notes.length));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.sylSrv.question.premises);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.Array.isArray(ctx.sylSrv.question.conclusion))("ngIfElse", _r10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("d-none", ctx.gameMode === "1");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngTemplateOutlet", _r0);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.sylSrv.question.premises);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.Array.isArray(ctx.sylSrv.question.conclusion))("ngIfElse", _r15);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx.trueButtonToTheRight);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.trueButtonToTheRight);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_10__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgTemplateOutlet, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgStyle, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_11__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_11__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgModel, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_12__.NgbCarousel, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_12__.NgbSlide, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_12__.NgbProgressbar, _components_card_card_component__WEBPACK_IMPORTED_MODULE_7__.CardComponent],
      styles: ["[_nghost-%COMP%]     .timerbar .progress-bar {\n    text-align: right;\n}\n\n.battlefield[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n    line-height: 1.3;\n    margin-block: 1rem;\n}\n\n.timerbar-wrap[_ngcontent-%COMP%] {\r\n    padding: 8px;\r\n    width: 100%;\r\n}\n\n.timerbar[_ngcontent-%COMP%] {\n    height: 1.25rem;\n}\n\n.premises[_ngcontent-%COMP%], .conclusions[_ngcontent-%COMP%] {\n    display: grid;\n    gap: 0.75rem;\n}\n\n.instructions[_ngcontent-%COMP%] {\n    display: grid;\n    gap: 0.5rem;\n    font-size: 1.4rem;\n    line-height: 1.1;\n    margin-block: 0.5rem;\n}\n.notes[_ngcontent-%COMP%] {\n    display: grid;\n    gap: 0.25rem;\n    font-size: 1.2rem;\n    line-height: 1.2;\n}\n.game-options[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 0.75rem;\n    margin-bottom: 0.75rem;\n    padding-bottom: 0.75rem;\n    border-bottom: 1px solid rgba(var(--app-gray_300), 1);\n    font-size: 1rem;\n}\n\n.compact-select[_ngcontent-%COMP%] {\n    width: auto;\n    min-width: 78px;\n}\n\n.attention-cue[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 0.45rem;\n    padding: 0.35rem 0.6rem;\n    margin-bottom: 0.5rem;\n    border-radius: var(--border-radius_md);\n    background: rgba(var(--app-primary_100), 0.45);\n    color: rgba(var(--app-primary_800), 1);\n    font-size: 0.78rem;\n    font-weight: 700;\n    letter-spacing: 0.01em;\n}\n\n.premise-line[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: 1.8rem 1fr;\n    align-items: start;\n    gap: 0.35rem;\n}\n\n.premise-index[_ngcontent-%COMP%] {\n    display: inline-grid;\n    place-items: center;\n    width: 1.45rem;\n    height: 1.45rem;\n    border-radius: 50%;\n    background: rgba(var(--app-primary_100), 0.7);\n    color: rgba(var(--app-primary_800), 1);\n    font-size: 0.72rem;\n    font-weight: 800;\n}\n\n.visual-noise[_ngcontent-%COMP%] {\n    background-image:\n        radial-gradient(circle at 15% 25%, rgba(var(--app-indigo_200), 0.13) 0 2px, transparent 3px),\n        radial-gradient(circle at 78% 72%, rgba(var(--app-blue_200), 0.13) 0 2px, transparent 3px);\n    background-size: 31px 31px, 43px 43px;\n}\n\n@media (max-width: 576px) {\n    .game-options[_ngcontent-%COMP%] {\n        align-items: stretch;\n    }\n    .attention-cue[_ngcontent-%COMP%] {\n        justify-content: flex-start;\n    }\n}"]
    });
  }
}

/***/ }),

/***/ 5773:
/*!****************************************************************!*\
  !*** ./src/app/syllogimous/pages/history/history.component.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HistoryComponent": () => (/* binding */ HistoryComponent)
/* harmony export */ });
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var src_app_services_toast_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/toast.service */ 4465);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);








function HistoryComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 8)(1, "h3", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "Play to see something here");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "button", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function HistoryComponent_div_2_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r4);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r3.sylSrv.playArcadeMode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4, " Play ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](5, "i", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
}
function HistoryComponent_div_4_div_6_div_1_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "div", 28);
  }
  if (rf & 2) {
    const instruction_r14 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("innerHTML", instruction_r14, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeHtml"]);
  }
}
function HistoryComponent_div_4_div_6_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div")(1, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "Instructions");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](4, HistoryComponent_div_4_div_6_div_1_div_4_Template, 1, 1, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const q_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", q_r5.instructions);
  }
}
function HistoryComponent_div_4_div_6_div_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "div", 28);
  }
  if (rf & 2) {
    const note_r17 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("innerHTML", note_r17, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeHtml"]);
  }
}
function HistoryComponent_div_4_div_6_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, HistoryComponent_div_4_div_6_div_2_div_1_Template, 1, 1, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const q_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", q_r5.notes);
  }
}
function HistoryComponent_div_4_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, HistoryComponent_div_4_div_6_div_1_Template, 5, 1, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, HistoryComponent_div_4_div_6_div_2_Template, 2, 1, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const q_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", q_r5.instructions == null ? null : q_r5.instructions.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", q_r5.notes == null ? null : q_r5.notes.length);
  }
}
function HistoryComponent_div_4_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "div", 28);
  }
  if (rf & 2) {
    const p_r20 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("innerHTML", p_r20, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeHtml"]);
  }
}
function HistoryComponent_div_4_div_12_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "div", 28);
  }
  if (rf & 2) {
    const c_r22 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("innerHTML", c_r22, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeHtml"]);
  }
}
function HistoryComponent_div_4_div_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div")(1, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "Conclusion");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](4, HistoryComponent_div_4_div_12_div_4_Template, 1, 1, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const q_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", q_r5.conclusion);
  }
}
function HistoryComponent_div_4_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div")(1, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "Conclusion");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](3, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const q_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("innerHTML", q_r5.conclusion, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeHtml"]);
  }
}
function HistoryComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 12)(1, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function HistoryComponent_div_4_Template_button_click_3_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r26);
      const q_r5 = restoredCtx.$implicit;
      const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r25.copyQuestion(q_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4, "C");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](6, HistoryComponent_div_4_div_6_Template, 3, 2, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "div")(8, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](9, "Premises");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](11, HistoryComponent_div_4_div_11_Template, 1, 1, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](12, HistoryComponent_div_4_div_12_Template, 5, 1, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](13, HistoryComponent_div_4_ng_template_13_Template, 4, 1, "ng-template", null, 21, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "small", 22)(16, "div", 23)(17, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](18, "Type");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](20, "div", 23)(21, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](22, "Correct Answer");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](24, "div", 23)(25, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](26, "User Answer");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](27);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](28, "div", 23)(29, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](30, "Time");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](31);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](32, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const q_r5 = ctx.$implicit;
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵreference"](14);
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("timeout", q_r5.userAnswer === undefined)("correct", q_r5.userAnswer !== undefined && q_r5.userAnswer === q_r5.isValid)("incorrect", q_r5.userAnswer !== undefined && q_r5.userAnswer !== q_r5.isValid);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](q_r5.playgroundMode ? "Playground Mode" : "Arcade Mode");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", (q_r5.instructions == null ? null : q_r5.instructions.length) || (q_r5.notes == null ? null : q_r5.notes.length));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", q_r5.premises);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r1.Array.isArray(q_r5.conclusion))("ngIfElse", _r9);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", q_r5.type, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", q_r5.isValid, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", q_r5.userAnswer === undefined ? "Timeout" : q_r5.userAnswer, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", q_r5.userAnswer === undefined ? "Timeout" : _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](32, 15, (q_r5.answeredAt - q_r5.createdAt) / 1000, ".1-1") + "s", " ");
  }
}
function HistoryComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 31)(1, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function HistoryComponent_div_5_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r28);
      const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r27.loadMoreQuestions());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "Load More");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
}
class HistoryComponent {
  constructor(sylSrv, router, toaster) {
    this.sylSrv = sylSrv;
    this.router = router;
    this.toaster = toaster;
    this.Array = Array;
    this.EnumScreens = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumScreens;
    this.allQuestions = [];
    this.questions = [];
    this.sliceIdx = -25;
  }
  ngOnInit() {
    this.allQuestions = this.sylSrv.questions;
    this.loadMoreQuestions();
  }
  loadMoreQuestions() {
    this.sliceIdx += 25;
    this.questions.push(...this.allQuestions.slice(this.sliceIdx, this.sliceIdx + 25));
  }
  copyQuestion(q) {
    const el = document.createElement("TEXTAREA");
    document.body.appendChild(el);
    el.value = JSON.stringify(q, null, 2);
    el.focus();
    el.select();
    document.execCommand("copy");
    this.toaster.show("Question raw JSON data copied into your clipboard!", {
      classname: "bg-success text-light"
    });
    document.body.removeChild(el);
  }
  static {
    this.ɵfac = function HistoryComponent_Factory(t) {
      return new (t || HistoryComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__.SyllogimousService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](src_app_services_toast_service__WEBPACK_IMPORTED_MODULE_2__.ToastService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: HistoryComponent,
      selectors: [["app-history"]],
      decls: 13,
      vars: 5,
      consts: [["body", "", 1, "p-3"], ["class", "text-center", 4, "ngIf"], [1, "d-grid", "py-3", 2, "gap", "2rem"], ["class", "card mx-md-3", 3, "timeout", "correct", "incorrect", 4, "ngFor", "ngForOf"], ["class", "d-flex justify-content-center", 4, "ngIf"], ["footer", "", 1, "playcard-toolbar"], [1, "btn", "btn-outline-primary", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "text-center"], [1, "mb-3"], [1, "btn", "btn-lg", "btn-primary", 3, "click"], [1, "bi", "bi-play-fill"], [1, "card", "mx-md-3"], [1, "mode-title"], ["ngbTooltip", "Click here to copy the question raw JSON data", 1, "copy-paste", 3, "click"], [1, "question-text"], [4, "ngIf"], [1, "small", "text-muted", "mb-1"], [1, "premises"], [3, "innerHTML", 4, "ngFor", "ngForOf"], [4, "ngIf", "ngIfElse"], ["conclusionIsStringTemplate", ""], [1, "d-grid", 2, "grid-template-columns", "repeat(4, 1fr)"], [1, "bd-left"], [1, "fw-bold"], ["class", "notes", 4, "ngIf"], [1, "small", "text-muted"], [1, "instructions"], [3, "innerHTML"], [1, "notes"], [1, "conclusions"], [1, "d-flex", "justify-content-center"], [1, "btn", "btn-primary", 3, "click"]],
      template: function HistoryComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "app-card")(1, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, HistoryComponent_div_2_Template, 6, 0, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](4, HistoryComponent_div_4_Template, 33, 18, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](5, HistoryComponent_div_5_Template, 3, 0, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "div", 5)(7, "div")(8, "button", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function HistoryComponent_Template_button_click_8_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Start]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](9, "i", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](10, " Start ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.questions.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.questions);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.questions.length && ctx.questions.length !== ctx.allQuestions.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate2"]("", ctx.questions.length, " / ", ctx.allQuestions.length, "");
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__.NgbTooltip, _components_card_card_component__WEBPACK_IMPORTED_MODULE_3__.CardComponent, _angular_common__WEBPACK_IMPORTED_MODULE_6__.DecimalPipe],
      styles: ["[body][_ngcontent-%COMP%] {\n    position: absolute;\n    width: 100%;\n    max-height: 100%;\n    overflow: auto;\n}\n\n.question-text[_ngcontent-%COMP%] {\n    overflow-y: auto;\n    max-height: 350px;\n    padding: 0.75rem;\n    display: grid;\n    gap: 1rem;\n    line-height: 1.3;\n}\n\n.premises[_ngcontent-%COMP%], .conclusions[_ngcontent-%COMP%] {\n    display: grid;\n    gap: 0.5rem;\n}\n\n.correct[_ngcontent-%COMP%] {\n    background-color: #D4EDDA88;\n    color: #000;\n}\n\n.incorrect[_ngcontent-%COMP%] {\n    background-color: #F8D7DA88;\n    color: #000;\n}\n\n.timeout[_ngcontent-%COMP%] {\n    background-color: #E0E0E088;\n    color: #000;\n}\n\n\n.bd-left[_ngcontent-%COMP%] {\n    border-top: 1px solid #0006;\n    border-left: 1px solid #0006;\n    padding: 0.5rem;\n}\n\n.bd-left[_ngcontent-%COMP%]:first-child {\n    border-left: none;\n}\n\n.mode-title[_ngcontent-%COMP%] {\n    padding: 0.25rem 0.75rem;\n    font-size: 0.9rem;\n}\n\n.copy-paste[_ngcontent-%COMP%] {\n    position: absolute;\n    top: 0rem;\n    right: 0rem;\n    height: 2rem;\n    width: 2rem;\n    opacity: 0;\n}\n\n.instructions[_ngcontent-%COMP%] {\n    display: grid;\n    gap: 0.25rem;\n    font-size: 0.95rem;\n    line-height: 1.1;\n    margin-block: 0.25rem;\n}\n.notes[_ngcontent-%COMP%] {\n    display: grid;\n    gap: 0.125rem;\n    font-size: 0.85rem;\n    line-height: 1.2;\n}"]
    });
  }
}

/***/ }),

/***/ 3995:
/*!************************************************************!*\
  !*** ./src/app/syllogimous/pages/intro/intro.component.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "IntroComponent": () => (/* binding */ IntroComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);



class IntroComponent {
  constructor(sylSrv) {
    this.sylSrv = sylSrv;
  }
  static {
    this.ɵfac = function IntroComponent_Factory(t) {
      return new (t || IntroComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_0__.SyllogimousService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: IntroComponent,
      selectors: [["app-intro"]],
      decls: 28,
      vars: 0,
      consts: [["body", "", 1, "py-3", "px-md-3"], ["href", "https://en.wikipedia.org/wiki/Relational_frame_theory", "target", "_blank"], [1, "d-grid", "justify-content-start", "gap-1"], ["href", "https://discord.gg/brain", "target", "_blank"], ["footer", "", 1, "playcard-toolbar"], [1, "form-check"], ["type", "checkbox", "value", "", "id", "dontShowAnymore", 1, "form-check-input"], ["dontShowAnymore", ""], ["for", "dontShowAnymore", 1, "form-check-label"], [1, "btn", "btn-outline-primary", 3, "click"]],
      template: function IntroComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-card")(1, "div", 0)(2, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Welcome to Syllogimous!");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Syllogimous v4 takes classic logic challenges and turns them into a brain workout. This latest version introduces new features designed to enhance your brain training experience.");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Syllogimous is based on ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "a", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9, "Relational Frame Theory (RFT)");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10, ", a psychological theory that suggests that the fundamental process of human thought involves forming relationships between concepts. Studies indicate that training in relational skills can significantly enhance cognitive functions.");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12, "Therefore, by playing Syllogimous, you're boosting your problem-solving skills, hopefully while having fun.");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14, "Useful Links");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "div", 2)(16, "a", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](17, "Mind building discord server");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "div", 4)(19, "div")(20, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](21, "input", 6, 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24, " Don't show anymore ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "div")(26, "button", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function IntroComponent_Template_button_click_26_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
            const _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreference"](22);
            return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.sylSrv.skipIntro(_r0.checked));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](27, "Skip Intro");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
        }
      },
      dependencies: [_components_card_card_component__WEBPACK_IMPORTED_MODULE_1__.CardComponent]
    });
  }
}

/***/ }),

/***/ 9105:
/*!************************************************************************!*\
  !*** ./src/app/syllogimous/pages/other-games/other-games.component.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OtherGamesComponent": () => (/* binding */ OtherGamesComponent)
/* harmony export */ });
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);




class OtherGamesComponent {
  constructor(router) {
    this.router = router;
    this.EnumScreens = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumScreens;
  }
  static {
    this.ɵfac = function OtherGamesComponent_Factory(t) {
      return new (t || OtherGamesComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: OtherGamesComponent,
      selectors: [["app-other-games"]],
      decls: 43,
      vars: 0,
      consts: [["body", "", 1, "py-3", "px-md-3"], [1, "d-grid", "gap-3"], [1, "section-minititle"], [1, "d-grid", "justify-content-start"], ["href", "https://4skinskywalker.github.io/3D-Hyper-N-back/", "target", "_blank"], ["href", "https://4skinskywalker.github.io/3D-Dual-N-back-Cubeception/", "target", "_blank"], ["href", "https://4skinskywalker.github.io/3D-Dual-N-back-Cube-in-the-Middle/", "target", "_blank"], ["href", "https://4skinskywalker.github.io/3d-rotation/", "target", "_blank"], ["href", "https://4skinskywalker.github.io/Mental-Rotation-Training/", "target", "_blank"], ["href", "https://4skinskywalker.github.io/logi-number/", "target", "_blank"], ["href", "https://4skinskywalker.github.io/Word-Memorization-Training/", "target", "_blank"], ["footer", "", 1, "playcard-toolbar"], [1, "btn", "btn-outline-primary", 3, "click"], [1, "bi", "bi-arrow-left"]],
      template: function OtherGamesComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-card")(1, "div", 0)(2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Feel free to explore a collection of games I've created over the years. Take a moment to check them out and challenge your mind!");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "I'd love to hear your ideas and opinions, so don't hesitate to share them, you can find me on Telegram ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "i");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "@FredoCorleone");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, ".");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10, "Wishing you a great life and happy brain training!");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "div", 1)(12, "div")(13, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14, "N-back Games");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "div", 3)(16, "a", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](17, "3D Hyper N-back");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "a", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](19, "3D Dual N-back (Cubeception)");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "a", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](21, "3D Dual N-back (Cube in the Middle)");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](22, "div")(23, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24, "Mental Rotation Games");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "div", 3)(26, "a", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](27, "3D Rotation");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](28, "a", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](29, "Box Mental Rotation");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](30, "div")(31, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](32, "Miscellaneous Games");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "div", 3)(34, "a", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](35, "Logi Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](36, "a", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](37, "Word Memorization Training");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](38, "div", 11)(39, "div")(40, "button", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function OtherGamesComponent_Template_button_click_40_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Start]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](41, "i", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](42, " Start ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
        }
      },
      dependencies: [_components_card_card_component__WEBPACK_IMPORTED_MODULE_1__.CardComponent]
    });
  }
}

/***/ }),

/***/ 2120:
/*!********************************************************************************!*\
  !*** ./src/app/syllogimous/pages/playground-mode/playground-mode.component.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PlaygroundModeComponent": () => (/* binding */ PlaygroundModeComponent)
/* harmony export */ });
/* harmony import */ var C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 5861);
/* harmony import */ var src_app_syllogimous_models_settings_models__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/syllogimous/models/settings.models */ 5003);
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../constants/local-storage.constants */ 6376);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);
/* harmony import */ var src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/syllogimous/services/syllogimous.service */ 3943);
/* harmony import */ var _shared_components_dynamic_form_dynamic_form_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../shared/components/dynamic-form/dynamic-form.component */ 1224);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);
/* harmony import */ var _settings_timer_choose_timer_choose_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../settings/timer-choose/timer-choose.component */ 1532);
/* harmony import */ var _settings_game_mode_choose_game_mode_choose_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../settings/game-mode-choose/game-mode-choose.component */ 9871);












function PlaygroundModeComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 12)(1, "h4", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Error");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function PlaygroundModeComponent_ng_template_0_Template_button_click_3_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r4);
      const modal_r2 = restoredCtx.$implicit;
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](modal_r2.dismiss());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "div", 16)(7, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function PlaygroundModeComponent_ng_template_0_Template_button_click_7_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r4);
      const modal_r2 = restoredCtx.$implicit;
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](modal_r2.dismiss());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8, "OK");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", ctx_r1.validationError, " ");
  }
}
function capitalize(val) {
  return val[0].toUpperCase() + val.slice(1);
}
function decomposeCamelCase(val) {
  const splitted = val.split(/(?=[A-Z][a-z])/);
  return splitted.map(x => capitalize(x)).join(" ");
}
class PlaygroundModeComponent {
  constructor(router, modalService, sylSrv) {
    this.router = router;
    this.modalService = modalService;
    this.sylSrv = sylSrv;
    this.EnumScreens = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_2__.EnumScreens;
    this.fields = [];
    this.formData = {};
    this.validationError = null;
    const settings = this.loadPlaygroundSettings() || new src_app_syllogimous_models_settings_models__WEBPACK_IMPORTED_MODULE_1__.Settings();
    this.genericEnables = Object.entries(settings.enabled).filter(([field]) => field !== "binary");
    this.binaryEnables = Object.entries(settings.enabled.binary);
    this.questionControls = Object.entries(settings.question);
    // Create generic boolean controls
    for (const [field, value] of this.genericEnables) {
      this.fields.push({
        type: "checkbox",
        label: decomposeCamelCase(field),
        field,
        value
      });
    }
    // Create controls for questions (enable checkbox and num of premises slider)
    let isFirst = true;
    for (const [qt, qs] of this.questionControls) {
      const filler = isFirst ? '<div class="pt-3"></div>' : "<div></div>";
      isFirst = false;
      this.fields.push({
        filler,
        field: "",
        label: ""
      }, {
        field: qt,
        label: decomposeCamelCase(qt),
        type: "checkbox",
        value: qs.enabled
      }, {
        field: qt + "premises",
        label: "Number of Premises",
        type: "range",
        value: qs.getNumOfPremises(),
        min: qs.minNumOfPremises,
        max: qs.maxNumOfPremises,
        step: 1
      });
    }
    // Create binary boolean controls
    for (const [field, value] of this.binaryEnables) {
      this.fields.push({
        type: "checkbox",
        label: decomposeCamelCase(field),
        field,
        value
      });
    }
  }
  play(content) {
    var _this = this;
    return (0,C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const settings = new src_app_syllogimous_models_settings_models__WEBPACK_IMPORTED_MODULE_1__.Settings();
      // Set generic boolean values
      for (const [field, value] of _this.genericEnables) {
        settings.enabled[field] = _this.formData[field];
      }
      // Set binary boolean values
      for (const [field, value] of _this.binaryEnables) {
        settings.enabled.binary[field] = _this.formData[field];
      }
      // Set question enables and num of premises
      for (const [qt, qs] of _this.questionControls) {
        const _qt = qt;
        settings.question[_qt].enabled = _this.formData[_qt];
        settings.question[_qt].setNumOfPremises(_this.formData[_qt + "premises"]);
      }
      // Check configuration
      _this.validationError = (0,src_app_syllogimous_models_settings_models__WEBPACK_IMPORTED_MODULE_1__.areSettingsInvalid)(settings);
      if (_this.validationError) {
        yield _this.modalService.open(content, {
          centered: true
        }).result;
        return;
      }
      _this.sylSrv.playgroundSettings = settings;
      console.log("Playground settings", settings);
      _this.savePlaygroundSettings(settings);
      _this.sylSrv.play();
    })();
  }
  loadPlaygroundSettings() {
    const serialized = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_3__.LS_PG_SETTINGS);
    if (serialized) {
      const deserialized = JSON.parse(serialized);
      return new src_app_syllogimous_models_settings_models__WEBPACK_IMPORTED_MODULE_1__.Settings(deserialized);
    }
    return undefined;
  }
  savePlaygroundSettings(settings) {
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_3__.LS_PG_SETTINGS, JSON.stringify(settings));
  }
  static {
    this.ɵfac = function PlaygroundModeComponent_Factory(t) {
      return new (t || PlaygroundModeComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_11__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_4__.SyllogimousService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
      type: PlaygroundModeComponent,
      selectors: [["app-playground-Mode"]],
      decls: 30,
      vars: 2,
      consts: [["content", ""], ["body", "", 1, "d-grid", "py-3", "px-md-3", 2, "gap", "2rem"], [1, "text-center", "lead"], [1, "card", "shadow-sm"], [1, "card-header", "py-2", "small"], [1, "card-body"], ["gap", "0.5rem", 3, "fields", "emitInitial", "formValueChanged"], ["footer", "", 1, "playcard-toolbar"], [1, "btn", "btn-outline-primary", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "btn", "btn-primary", 3, "click"], [1, "bi", "bi-play-fill"], [1, "modal-header"], ["id", "modal-basic-title", 1, "modal-title"], ["aria-label", "Close", 1, "btn-close", 3, "click"], [1, "modal-body"], [1, "modal-footer"], [1, "btn", "btn-danger", 3, "click"]],
      template: function PlaygroundModeComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](0, PlaygroundModeComponent_ng_template_0_Template, 9, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "app-card")(3, "div", 1)(4, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "Playground is a freestyle mode where questions are just for practice, they don't count for points or stats.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "div", 3)(7, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8, "Game mode");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](10, "app-game-mode-choose");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "div", 3)(12, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13, "Timer mode");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](15, "app-timer-choose");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "div", 3)(17, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](18, "Questions and premises");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](19, "div", 5)(20, "app-dynamic-form", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("formValueChanged", function PlaygroundModeComponent_Template_app_dynamic_form_formValueChanged_20_listener($event) {
            return ctx.formData = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](21, "div", 7)(22, "div")(23, "button", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function PlaygroundModeComponent_Template_button_click_23_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Start]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](24, "i", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](25, " Start ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](26, "div")(27, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function PlaygroundModeComponent_Template_button_click_27_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r6);
            const _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx.play(_r0));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](28, " Play ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](29, "i", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](20);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("fields", ctx.fields)("emitInitial", true);
        }
      },
      dependencies: [_shared_components_dynamic_form_dynamic_form_component__WEBPACK_IMPORTED_MODULE_5__.DynamicFormComponent, _components_card_card_component__WEBPACK_IMPORTED_MODULE_6__.CardComponent, _settings_timer_choose_timer_choose_component__WEBPACK_IMPORTED_MODULE_7__.TimerChooseComponent, _settings_game_mode_choose_game_mode_choose_component__WEBPACK_IMPORTED_MODULE_8__.GameModeChooseComponent],
      styles: ["@media (max-width: 768px) {\n    [_nghost-%COMP%]     input[type=\"range\"] {\n        max-width: 80%;\n    }\n}"]
    });
  }
}

/***/ }),

/***/ 9871:
/*!*******************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/settings/game-mode-choose/game-mode-choose.component.ts ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "GameModeChooseComponent": () => (/* binding */ GameModeChooseComponent)
/* harmony export */ });
/* harmony import */ var C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 5861);
/* harmony import */ var _constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../constants/local-storage.constants */ 6376);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);




class GameModeChooseComponent {
  constructor() {}
  ngAfterViewInit() {
    const gameMode = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_GAME_MODE) || '0';
    document.querySelector(`#mode-choice-${gameMode}`).checked = true;
  }
  setMode(gameMode) {
    return (0,C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_GAME_MODE, gameMode);
    })();
  }
  static {
    this.ɵfac = function GameModeChooseComponent_Factory(t) {
      return new (t || GameModeChooseComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: GameModeChooseComponent,
      selectors: [["app-game-mode-choose"]],
      decls: 9,
      vars: 0,
      consts: [[1, "game-mode-choices"], [1, "game-mode-choice"], ["type", "radio", "id", "mode-choice-0", "name", "mode-kind", 3, "click"], ["for", "mode-choice-0", "ngbTooltip", "View all premises on the screen simultaneously"], ["type", "radio", "id", "mode-choice-1", "name", "mode-kind", 3, "click"], ["for", "mode-choice-1", "ngbTooltip", "View one premise at a time in a carousel format"]],
      template: function GameModeChooseComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "input", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function GameModeChooseComponent_Template_input_click_2_listener() {
            return ctx.setMode("0");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "label", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "View all premises");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 1)(6, "input", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function GameModeChooseComponent_Template_input_click_6_listener() {
            return ctx.setMode("1");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, "Carousel");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
        }
      },
      dependencies: [_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_3__.NgbTooltip],
      styles: ["[_nghost-%COMP%] {\n    display: block;\n}\n\n.game-mode-choices[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: 1fr 1fr 1fr;\n    gap: 1rem;\n}\n\n.game-mode-choice[_ngcontent-%COMP%] {\n    white-space: nowrap;\n    display: flex;\n    gap: 0.25rem;\n}\n\n.game-mode-choice[_ngcontent-%COMP%] {\n    cursor: pointer;\n}\n\n@media (max-width: 768px) {\n    .game-mode-choices[_ngcontent-%COMP%] {\n        grid-template-columns: 1fr;\n        gap: 0.5rem;\n    }\n}"]
    });
  }
}

/***/ }),

/***/ 3135:
/*!***************************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/settings/modal-timer-settings/modal-timer-settings.component.ts ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LS_CUSTOM_TIMERS_KEY": () => (/* binding */ LS_CUSTOM_TIMERS_KEY),
/* harmony export */   "ModalTimerSettingsComponent": () => (/* binding */ ModalTimerSettingsComponent)
/* harmony export */ });
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/shared/shared.module */ 4466);
/* harmony import */ var src_app_syllogimous_constants_question_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/syllogimous/constants/question.constants */ 6189);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);
/* harmony import */ var _shared_components_dynamic_form_dynamic_form_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../shared/components/dynamic-form/dynamic-form.component */ 1224);





const LS_CUSTOM_TIMERS_KEY = "SYL_CUSTOM_TIMERS";
class ModalTimerSettingsComponent {
  constructor(activeModal) {
    this.activeModal = activeModal;
    this.fields = [];
    this.formData = {};
    this.load();
    for (const type of Object.values(src_app_syllogimous_constants_question_constants__WEBPACK_IMPORTED_MODULE_1__.EnumQuestionType)) {
      this.fields.push({
        field: type,
        label: type,
        type: "range",
        value: this.formData[type] || 90,
        min: 15,
        max: 240,
        step: 5
      });
    }
  }
  load() {
    this.formData = JSON.parse(localStorage.getItem(LS_CUSTOM_TIMERS_KEY) || "{}");
  }
  save() {
    localStorage.setItem(LS_CUSTOM_TIMERS_KEY, JSON.stringify(this.formData));
    this.activeModal.close("Closed");
  }
  static {
    this.ɵfac = function ModalTimerSettingsComponent_Factory(t) {
      return new (t || ModalTimerSettingsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbActiveModal));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: ModalTimerSettingsComponent,
      selectors: [["app-modal-timer-settings"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵStandaloneFeature"]],
      decls: 11,
      vars: 1,
      consts: [[1, "modal-body", "text-center"], [1, "my-4", "text-start", 2, "font-size", "1.15rem"], [1, "timers-overflow"], [3, "fields", "formValueChanged"], [1, "d-flex", "gap-3", "justify-content-center"], [1, "btn", "btn-outline-secondary", 2, "width", "100px", 3, "click"], [1, "btn", "btn-primary", 2, "width", "100px", 3, "click"]],
      template: function ModalTimerSettingsComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 0)(1, "h4");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Timer Settings");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 1)(4, "div", 2)(5, "app-dynamic-form", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("formValueChanged", function ModalTimerSettingsComponent_Template_app_dynamic_form_formValueChanged_5_listener($event) {
            return ctx.formData = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "div", 4)(7, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function ModalTimerSettingsComponent_Template_button_click_7_listener() {
            return ctx.activeModal.dismiss();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8, "Cancel");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "button", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function ModalTimerSettingsComponent_Template_button_click_9_listener() {
            return ctx.save();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10, "Save");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("fields", ctx.fields);
        }
      },
      dependencies: [src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule, _shared_components_dynamic_form_dynamic_form_component__WEBPACK_IMPORTED_MODULE_2__.DynamicFormComponent],
      styles: [".timers-overflow[_ngcontent-%COMP%] {\n    max-height: 450px;\n    overflow-y: auto;\n    padding: 2.5% 20% 2.5% 2.5%;\n}"]
    });
  }
}

/***/ }),

/***/ 6708:
/*!******************************************************************!*\
  !*** ./src/app/syllogimous/pages/settings/settings.component.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SettingsComponent": () => (/* binding */ SettingsComponent)
/* harmony export */ });
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/forms */ 4006);
/* harmony import */ var _services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/progress-and-performance.service */ 2740);
/* harmony import */ var _constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../constants/local-storage.constants */ 6376);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _services_training_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/training.service */ 3614);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _shared_components_input_input_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../shared/components/input/input.component */ 228);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);
/* harmony import */ var _timer_choose_timer_choose_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./timer-choose/timer-choose.component */ 1532);
/* harmony import */ var _game_mode_choose_game_mode_choose_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./game-mode-choose/game-mode-choose.component */ 9871);














function SettingsComponent_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 39)(1, "div", 7)(2, "input", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function SettingsComponent_div_41_Template_input_change_2_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);
      const stimulus_r1 = restoredCtx.$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.setStimulus(stimulus_r1.key, $event.target.checked));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "label", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const stimulus_r1 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("id", "stimulus-" + stimulus_r1.key)("checked", ctx_r0.trainingPreferences.stimuli[stimulus_r1.key]);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("for", "stimulus-" + stimulus_r1.key);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](stimulus_r1.label);
  }
}
const _c0 = function () {
  return {
    key: "tlbcCodes",
    label: "TLBC-style codes"
  };
};
const _c1 = function () {
  return {
    key: "garbageWords",
    label: "Garbage consonant words"
  };
};
const _c2 = function () {
  return {
    key: "meaningfulNouns",
    label: "Meaningful nouns"
  };
};
const _c3 = function () {
  return {
    key: "meaningfulAdjectives",
    label: "Meaningful adjectives"
  };
};
const _c4 = function () {
  return {
    key: "emoji",
    label: "Emojis"
  };
};
const _c5 = function () {
  return {
    key: "abstractSymbols",
    label: "Abstract / Voronoi-style symbols"
  };
};
const _c6 = function (a0, a1, a2, a3, a4, a5) {
  return [a0, a1, a2, a3, a4, a5];
};
class SettingsComponent {
  constructor(router, sylSrv, progressAndPerformanceService, trainingService) {
    this.router = router;
    this.sylSrv = sylSrv;
    this.progressAndPerformanceService = progressAndPerformanceService;
    this.trainingService = trainingService;
    this.Math = Math;
    this.EnumScreens = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumScreens;
    this.dailyProgressMinutes = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(_services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_DAILY_GOAL);
    this.weeklyProgressMinutes = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(_services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_WEEKLY_GOAL);
    this.trainingUnitLength = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(_services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_TRAINING_UNIT_LENGTH);
    this.premisesUpThreshold = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(_services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PREMISES_UP_THRESHOLD);
    this.premisesDownThreshold = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(_services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PREMISES_DOWN_THRESHOLD);
    this.sessionMinutes = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(20);
    this.questionTimerSeconds = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(30);
    this.logicComplexity = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(1);
    this.trainingPreferences = this.trainingService.getPreferences();
    this.sessionMinutes.setValue(this.trainingPreferences.sessionMinutes);
    this.questionTimerSeconds.setValue(this.trainingPreferences.questionTimerSeconds);
    this.logicComplexity.setValue(this.trainingPreferences.logicComplexity);
    this.sessionMinutes.valueChanges.subscribe(value => this.saveTrainingPreference('sessionMinutes', Number(value)));
    this.questionTimerSeconds.valueChanges.subscribe(value => this.saveTrainingPreference('questionTimerSeconds', Number(value)));
    this.logicComplexity.valueChanges.subscribe(value => this.saveTrainingPreference('logicComplexity', Number(value)));
    const daily = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_2__.LS_DAILY_GOAL);
    this.dailyProgressMinutes.setValue(Number(daily) || _services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_DAILY_GOAL);
    this.dailyProgressMinutes.valueChanges.subscribe(v => localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_2__.LS_DAILY_GOAL, String(v)));
    const weekly = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_2__.LS_WEEKLY_GOAL);
    this.weeklyProgressMinutes.setValue(Number(weekly) || _services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_WEEKLY_GOAL);
    this.weeklyProgressMinutes.valueChanges.subscribe(v => localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_2__.LS_WEEKLY_GOAL, String(v)));
    const {
      trainingUnitLength,
      premisesUpThreshold,
      premisesDownThreshold
    } = this.progressAndPerformanceService.getTrainingUnitSettings();
    this.trainingUnitLength.setValue(trainingUnitLength);
    this.trainingUnitLength.valueChanges.subscribe(v => localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_2__.LS_TRAINING_UNIT_LENGTH, String(v)));
    this.premisesUpThreshold.setValue(premisesUpThreshold);
    this.premisesUpThreshold.valueChanges.subscribe(v => localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_2__.LS_PREMISES_UP_THRESHOLD, String(v)));
    this.premisesDownThreshold.setValue(premisesDownThreshold);
    this.premisesDownThreshold.valueChanges.subscribe(v => localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_2__.LS_PREMISES_DOWN_THRESHOLD, String(v)));
  }
  saveTrainingPreference(key, value) {
    this.trainingPreferences = {
      ...this.trainingPreferences,
      [key]: value
    };
    this.trainingService.savePreferences(this.trainingPreferences);
  }
  setStimulus(key, enabled) {
    this.trainingPreferences = {
      ...this.trainingPreferences,
      stimuli: {
        ...this.trainingPreferences.stimuli,
        [key]: enabled
      }
    };
    this.trainingService.savePreferences(this.trainingPreferences);
    this.trainingPreferences = this.trainingService.getPreferences();
  }
  static {
    this.ɵfac = function SettingsComponent_Factory(t) {
      return new (t || SettingsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_11__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_3__.SyllogimousService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_1__.ProgressAndPerformanceService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_services_training_service__WEBPACK_IMPORTED_MODULE_4__.TrainingService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
      type: SettingsComponent,
      selectors: [["app-settings"]],
      decls: 104,
      vars: 42,
      consts: [["body", "", 1, "d-grid", "py-3", "px-md-3", 2, "gap", "2rem"], [1, "card", "shadow-sm"], [1, "card-header", "py-2", "small"], [1, "card-body"], [1, "card-body", "d-grid", "gap-3"], ["type", "range", "min", "5", "max", "60", "step", "5", "name", "sessionMinutes", 3, "label", "ngControl", "noParenthesisValue"], ["type", "range", "min", "10", "max", "120", "step", "5", "name", "questionTimerSeconds", 3, "label", "ngControl", "noParenthesisValue"], [1, "form-check", "form-switch"], ["id", "adaptiveMix", "type", "checkbox", 1, "form-check-input", 3, "checked", "change"], ["for", "adaptiveMix", 1, "form-check-label"], [1, "text-muted"], ["id", "focusReading", "type", "checkbox", 1, "form-check-input", 3, "checked", "change"], ["for", "focusReading", 1, "form-check-label"], [1, "small", "text-muted"], [1, "row", "g-2"], ["class", "col-md-6", 4, "ngFor", "ngForOf"], ["id", "connectionBranching", "type", "checkbox", 1, "form-check-input", 3, "checked", "change"], ["for", "connectionBranching", 1, "form-check-label"], ["id", "backtracking180", "type", "checkbox", 1, "form-check-input", 3, "checked", "change"], ["for", "backtracking180", 1, "form-check-label"], ["id", "visualNoise", "type", "checkbox", 1, "form-check-input", 3, "checked", "change"], ["for", "visualNoise", 1, "form-check-label"], [1, "my-0"], ["id", "negation", "type", "checkbox", 1, "form-check-input", 3, "checked", "change"], ["for", "negation", 1, "form-check-label"], ["id", "metaRelations", "type", "checkbox", 1, "form-check-input", 3, "checked", "change"], ["for", "metaRelations", 1, "form-check-label"], [1, "d-grid", 2, "gap", "0.75rem"], ["type", "range", "min", "15", "max", "60", "step", "5", "name", "dailyProgressMinutes", 3, "label", "ngControl", "noParenthesisValue"], ["type", "range", "min", "60", "max", "240", "step", "5", "name", "weeklyProgressMinutes", 3, "label", "ngControl", "noParenthesisValue"], [1, "d-grid", 2, "gap", "1rem"], ["type", "range", "min", "10", "max", "30", "step", "5", "name", "trainingUnitLength", 3, "label", "ngControl", "noParenthesisValue"], ["type", "range", "min", "0", "max", "0.9", "step", "0.1", "helper", "Percentage of incorrect answers at which premises will decrease", "name", "premisesDownThreshold", 3, "label", "ngControl", "noParenthesisValue"], ["type", "range", "min", "0.1", "max", "1", "step", "0.1", "helper", "Percentage of correct answers required for premises to increase", "name", "premisesUpThreshold", 3, "label", "ngControl", "noParenthesisValue"], ["footer", "", 1, "playcard-toolbar"], [1, "btn", "btn-outline-primary", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "btn", "btn-primary", 3, "click"], [1, "bi", "bi-play-fill"], [1, "col-md-6"], ["type", "checkbox", 1, "form-check-input", 3, "id", "checked", "change"], [1, "form-check-label", 3, "for"]],
      template: function SettingsComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "app-card")(1, "div", 0)(2, "div", 1)(3, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, "Game mode");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](6, "app-game-mode-choose");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "div", 1)(8, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](9, "Timer mode");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](11, "app-timer-choose");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "div", 1)(13, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14, "Training sessions");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](15, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](16, "app-input", 5)(17, "app-input", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](18, "div", 7)(19, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function SettingsComponent_Template_input_change_19_listener($event) {
            return ctx.saveTrainingPreference("adaptiveMix", $event.target.checked);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](20, "label", 9)(21, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](22, "Adaptive category mix");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](23, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](24, "small", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](25, "Shows weaker question types more often while still revisiting strong ones.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](26, "div", 7)(27, "input", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function SettingsComponent_Template_input_change_27_listener($event) {
            return ctx.saveTrainingPreference("focusReading", $event.target.checked);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](28, "label", 12)(29, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](30, "Start in focus reading");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](31, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](32, "small", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](33, "Presents one premise at a time to reduce scanning and distraction.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](34, "div", 1)(35, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](36, "Stimulus sets");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](37, "div", 3)(38, "p", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](39, "Mix several sets for transfer, or leave only TLBC-style codes / meaningful words enabled for a focused session.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](40, "div", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](41, SettingsComponent_div_41_Template, 5, 4, "div", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](42, "div", 1)(43, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](44, "Relational challenge");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](45, "div", 4)(46, "div", 7)(47, "input", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function SettingsComponent_Template_input_change_47_listener($event) {
            return ctx.saveTrainingPreference("connectionBranching", $event.target.checked);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](48, "label", 17)(49, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](50, "Connection branching");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](51, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](52, "small", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](53, "Builds tree-shaped relation maps instead of only straight chains.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](54, "div", 7)(55, "input", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function SettingsComponent_Template_input_change_55_listener($event) {
            return ctx.saveTrainingPreference("backtracking180", $event.target.checked);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](56, "label", 19)(57, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](58, "180\u00B0 comparison / temporal mode");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](59, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](60, "small", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](61, "Relations can reverse direction, requiring backtracking across the map.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](62, "div", 7)(63, "input", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function SettingsComponent_Template_input_change_63_listener($event) {
            return ctx.saveTrainingPreference("visualNoise", $event.target.checked);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](64, "label", 21)(65, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](66, "Light visual noise");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](67, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](68, "small", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](69, "Optional attentional interference. Disable it if reading clarity suffers.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](70, "hr", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](71, "div", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](72, "Advanced features are off by default for novice training.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](73, "div", 7)(74, "input", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function SettingsComponent_Template_input_change_74_listener($event) {
            return ctx.saveTrainingPreference("negation", $event.target.checked);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](75, "label", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](76, "Negated relation wording");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](77, "div", 7)(78, "input", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function SettingsComponent_Template_input_change_78_listener($event) {
            return ctx.saveTrainingPreference("metaRelations", $event.target.checked);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](79, "label", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](80, "Meta-relations / relational analogies");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](81, "div", 1)(82, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](83, "Playtime settings");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](84, "div", 3)(85, "div", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](86, "app-input", 28)(87, "app-input", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](88, "div", 1)(89, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](90, "Performance tracker");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](91, "div", 3)(92, "div", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](93, "app-input", 31)(94, "app-input", 32)(95, "app-input", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](96, "div", 34)(97, "button", 35);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function SettingsComponent_Template_button_click_97_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Start]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](98, "i", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](99, " Start ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](100, "div")(101, "button", 37);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function SettingsComponent_Template_button_click_101_listener() {
            return ctx.sylSrv.playArcadeMode();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](102, " Play ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](103, "i", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](16);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("label", "Category session: " + ctx.sessionMinutes.value + " minutes")("ngControl", ctx.sessionMinutes)("noParenthesisValue", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("label", "Default question timer: " + ctx.questionTimerSeconds.value + " seconds")("ngControl", ctx.questionTimerSeconds)("noParenthesisValue", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("checked", ctx.trainingPreferences.adaptiveMix);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("checked", ctx.trainingPreferences.focusReading);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](14);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction6"](35, _c6, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction0"](29, _c0), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction0"](30, _c1), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction0"](31, _c2), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction0"](32, _c3), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction0"](33, _c4), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction0"](34, _c5)));
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("checked", ctx.trainingPreferences.connectionBranching);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("checked", ctx.trainingPreferences.backtracking180);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("checked", ctx.trainingPreferences.visualNoise);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("checked", ctx.trainingPreferences.negation);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("checked", ctx.trainingPreferences.metaRelations);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("label", "Daily goal: " + ctx.dailyProgressMinutes.value + " minutes")("ngControl", ctx.dailyProgressMinutes)("noParenthesisValue", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("label", "Weekly goal: " + ctx.weeklyProgressMinutes.value + " minutes")("ngControl", ctx.weeklyProgressMinutes)("noParenthesisValue", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("label", "Sample size: " + ctx.trainingUnitLength.value + " questions")("ngControl", ctx.trainingUnitLength)("noParenthesisValue", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("label", "Premises decrease threshold: " + ctx.Math.round((ctx.premisesDownThreshold.value || 0) * 100) + "%")("ngControl", ctx.premisesDownThreshold)("noParenthesisValue", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("label", "Premises increase threshold: " + ctx.Math.round((ctx.premisesUpThreshold.value || 0) * 100) + "%")("ngControl", ctx.premisesUpThreshold)("noParenthesisValue", true);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_12__.NgForOf, _shared_components_input_input_component__WEBPACK_IMPORTED_MODULE_5__.InputComponent, _components_card_card_component__WEBPACK_IMPORTED_MODULE_6__.CardComponent, _timer_choose_timer_choose_component__WEBPACK_IMPORTED_MODULE_7__.TimerChooseComponent, _game_mode_choose_game_mode_choose_component__WEBPACK_IMPORTED_MODULE_8__.GameModeChooseComponent],
      styles: ["@media (max-width: 768px) {\n    [_nghost-%COMP%]     input[type=\"range\"] {\n        max-width: 80%;\n    }\n}"]
    });
  }
}

/***/ }),

/***/ 1532:
/*!***********************************************************************************!*\
  !*** ./src/app/syllogimous/pages/settings/timer-choose/timer-choose.component.ts ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TimerChooseComponent": () => (/* binding */ TimerChooseComponent)
/* harmony export */ });
/* harmony import */ var C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 5861);
/* harmony import */ var _constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../constants/local-storage.constants */ 6376);
/* harmony import */ var _modal_timer_settings_modal_timer_settings_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../modal-timer-settings/modal-timer-settings.component */ 3135);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 4006);







function TimerChooseComponent_option_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "option", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const seconds_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", seconds_r1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", seconds_r1, " s");
  }
}
const _c0 = function () {
  return [15, 20, 30, 45, 60, 90, 120];
};
class TimerChooseComponent {
  constructor(modalService) {
    this.modalService = modalService;
    this.fixedTimerSeconds = Number(localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_FIXED_TIMER_SECONDS)) || 30;
  }
  ngAfterViewInit() {
    const timerType = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_TIMER) || '0';
    const choice = document.querySelector(`#timer-choice-${timerType}`);
    if (choice) choice.checked = true;
  }
  setTimer(timerType) {
    var _this = this;
    return (0,C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_TIMER, timerType);
      if (timerType === '1') {
        const modalRef = _this.modalService.open(_modal_timer_settings_modal_timer_settings_component__WEBPACK_IMPORTED_MODULE_2__.ModalTimerSettingsComponent, {
          centered: true
        });
        yield modalRef.result;
      }
    })();
  }
  setFixedTimerSeconds(value) {
    this.fixedTimerSeconds = Math.max(10, Math.min(240, Number(value) || 30));
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_1__.LS_FIXED_TIMER_SECONDS, String(this.fixedTimerSeconds));
    this.setTimer('3');
  }
  static {
    this.ɵfac = function TimerChooseComponent_Factory(t) {
      return new (t || TimerChooseComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbModal));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: TimerChooseComponent,
      selectors: [["app-timer-choose"]],
      decls: 19,
      vars: 3,
      consts: [[1, "timer-choices"], [1, "timer-choice"], ["type", "radio", "id", "timer-choice-3", "name", "timer-kind", 3, "click"], ["for", "timer-choice-3", "ngbTooltip", "A fixed timer for every question"], [1, "form-select", "form-select-sm", "ms-2", 2, "width", "auto", 3, "value", "change"], [3, "value", 4, "ngFor", "ngForOf"], ["type", "radio", "id", "timer-choice-2", "name", "timer-kind", 3, "click"], ["for", "timer-choice-2", "ngbTooltip", "Timer adapts as you play"], ["type", "radio", "id", "timer-choice-1", "name", "timer-kind", 3, "click"], ["for", "timer-choice-1", "ngbTooltip", "Choose a separate timer for each type"], ["type", "radio", "id", "timer-choice-0", "name", "timer-kind", 3, "click"], ["for", "timer-choice-0", "ngbTooltip", "No timer at all"], [3, "value"]],
      template: function TimerChooseComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "input", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TimerChooseComponent_Template_input_click_2_listener() {
            return ctx.setTimer("3");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "label", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, "Fixed timer");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "select", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("change", function TimerChooseComponent_Template_select_change_5_listener($event) {
            return ctx.setFixedTimerSeconds($event.target.value);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](6, TimerChooseComponent_option_6_Template, 2, 2, "option", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div", 1)(8, "input", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TimerChooseComponent_Template_input_click_8_listener() {
            return ctx.setTimer("2");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10, "Adaptive timer");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "div", 1)(12, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TimerChooseComponent_Template_input_click_12_listener() {
            return ctx.setTimer("1");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "label", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14, "Per-type timers");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "div", 1)(16, "input", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TimerChooseComponent_Template_input_click_16_listener() {
            return ctx.setTimer("0");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](18, "Timer disabled");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx.fixedTimerSeconds);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](2, _c0));
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["ɵNgSelectMultipleOption"], _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbTooltip],
      styles: ["[_nghost-%COMP%] {\n    display: block;\n}\n\n.timer-choices[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n    gap: 1rem;\n}\n\n.timer-choice[_ngcontent-%COMP%] {\n    white-space: nowrap;\n    display: flex;\n    gap: 0.25rem;\n}\n\n.timer-choice[_ngcontent-%COMP%] {\n    cursor: pointer;\n}\n\n@media (max-width: 768px) {\n    .timer-choices[_ngcontent-%COMP%] {\n        grid-template-columns: 1fr;\n        gap: 0.5rem;\n    }\n}"]
    });
  }
}

/***/ }),

/***/ 2080:
/*!************************************************************!*\
  !*** ./src/app/syllogimous/pages/start/start.component.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StartComponent": () => (/* binding */ StartComponent)
/* harmony export */ });
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var src_app_utils_date__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/utils/date */ 9322);
/* harmony import */ var _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../constants/training.constants */ 6825);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/progress-and-performance.service */ 2740);
/* harmony import */ var _services_training_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/training.service */ 3614);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);
/* harmony import */ var _components_progress_and_performance_progress_and_performance_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../components/progress-and-performance/progress-and-performance.component */ 170);












function StartComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 37)(1, "div")(2, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "div", 38)(7, "button", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StartComponent_div_18_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r5);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r4.endTraining());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8, "End");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StartComponent_div_18_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r5);
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r6.resumeTraining());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10, "Resume");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("Continue ", ctx_r0.sylSrv.activeTrainingCategory.shortTitle, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate3"]("", ctx_r0.activeSession.questionsAnswered, " answered \u00B7 ", ctx_r0.activeSession.correct, " correct \u00B7 best streak ", ctx_r0.activeSession.bestStreak, "");
  }
}
function StartComponent_article_27_i_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "i", 58);
  }
  if (rf & 2) {
    const star_r10 = ctx.$implicit;
    const category_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("filled", star_r10 <= ctx_r8.categoryProgress[category_r7.id].stars);
  }
}
function StartComponent_article_27_div_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const category_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" Adaptive focus: ", ctx_r9.categoryProgress[category_r7.id].weakestType, " ");
  }
}
const _c0 = function () {
  return [1, 2, 3, 4, 5];
};
function StartComponent_article_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "article", 41)(1, "div", 42)(2, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](3, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "div", 26)(5, "div", 45)(6, "h3", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](11, StartComponent_article_27_i_11_Template, 1, 2, "i", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "p", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "div", 51)(15, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](16, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](17, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](19, "div", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](21, StartComponent_article_27_div_21_Template, 2, 1, "div", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](22, "button", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StartComponent_article_27_Template_button_click_22_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r14);
      const category_r7 = restoredCtx.$implicit;
      const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r13.startTraining(category_r7.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](24, "i", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const category_r7 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassMap"]("bi " + category_r7.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](category_r7.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("Level ", ctx_r1.categoryProgress[category_r7.id].level, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-label", ctx_r1.categoryProgress[category_r7.id].stars + " of 5 stars");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpureFunction0"](14, _c0));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](category_r7.description);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-label", "Overall mastery " + ctx_r1.categoryProgress[category_r7.id].mastery + " percent");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("width", ctx_r1.categoryProgress[category_r7.id].mastery, "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("Mastery ", ctx_r1.categoryProgress[category_r7.id].mastery, "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" Overall Levels 1\u20135 \u00B7 ", ctx_r1.getMasteryMilestone(ctx_r1.categoryProgress[category_r7.id]), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r1.categoryProgress[category_r7.id].questions);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" Train ", ctx_r1.sessionMinutes, " min ");
  }
}
function StartComponent_div_94_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Study the original error, then solve a transfer variant. Correct answers schedule follow-ups after 1, 3, and 7 days; wrong answers stay ready for another pass. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function StartComponent_div_95_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " No review is due now. New errors appear here immediately; spaced follow-ups return on schedule. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
class StartComponent {
  get visibleCategories() {
    const relational = new Set([_constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.Distinction, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.ComparisonTemporal, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.Spatial2D, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.Spatial3D, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.Arrangements, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.FormalLogic, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.Structural]);
    const recommended = new Set([_constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.Mixed, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.Distinction, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.ComparisonTemporal, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.Spatial2D, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.Spatial3D, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.PropositionalLogic, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.ArgumentValidity, _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.InconsistencyDetection]);
    if (this.activeTrainingArea === "recommended") return this.categories.filter(category => recommended.has(category.id));
    if (this.activeTrainingArea === "relational") return this.categories.filter(category => relational.has(category.id));
    return this.categories.filter(category => category.id !== _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory.Mixed && !relational.has(category.id));
  }
  constructor(sylSrv, router, progressAndPerformanceService, trainingService) {
    this.sylSrv = sylSrv;
    this.router = router;
    this.progressAndPerformanceService = progressAndPerformanceService;
    this.trainingService = trainingService;
    this.Array = Array;
    this.Math = Math;
    this.EnumScreens = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumScreens;
    this.EnumTrainingCategory = _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.EnumTrainingCategory;
    this.formatTime = src_app_utils_date__WEBPACK_IMPORTED_MODULE_1__.formatTime;
    this.TIER_SCORE_RANGES = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.TIER_SCORE_RANGES;
    this.tiers = Object.values(_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumTiers);
    this.nextTier = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumTiers.Savant;
    this.pointsRemaining = 0;
    this.questions = [];
    this.correctQs = [];
    this.incorrectQs = [];
    this.unansweredQs = [];
    this.currentStreak = [];
    this.longestStreak = [];
    this.timePlayedToday = 0;
    this.timePlayedThisWeek = 0;
    this.reviewPending = 0;
    this.reviewScheduled = 0;
    this.reviewStats = {
      attempts: 0,
      correct: 0,
      incorrect: 0,
      timeouts: 0,
      mastered: 0
    };
    this.categories = _constants_training_constants__WEBPACK_IMPORTED_MODULE_2__.TRAINING_CATEGORIES;
    this.activeTrainingArea = "recommended";
    this.categoryProgress = {};
    this.trainingStreak = 0;
    this.sessionMinutes = 20;
    this.timePlayedToday = progressAndPerformanceService.getTimePlayed(progressAndPerformanceService.getToday());
    this.timePlayedThisWeek = progressAndPerformanceService.getTimePlayedThisWeek(progressAndPerformanceService.getToday());
  }
  ngOnInit() {
    const currTierIdx = this.tiers.findIndex(tier => tier === this.sylSrv.tier);
    this.nextTier = this.tiers[currTierIdx + 1] || _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.NO_DATA;
    this.pointsRemaining = this.nextTier !== _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.NO_DATA ? _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.TIER_SCORE_RANGES[this.nextTier].minScore - this.sylSrv.score : 0;
    this.questions = this.sylSrv.questions;
    this.reviewPending = this.sylSrv.getReviewQueueCount();
    this.reviewScheduled = this.sylSrv.getScheduledReviewCount();
    this.reviewStats = this.sylSrv.getReviewStats();
    this.categoryProgress = this.trainingService.getAllCategoryProgress();
    this.trainingStreak = this.trainingService.getTrainingStreak();
    this.sessionMinutes = this.trainingService.getPreferences().sessionMinutes;
    this.activeSession = this.trainingService.getActiveSession();
    if (this.activeSession && this.trainingService.isSessionExpired()) {
      this.trainingService.clearSession();
      this.activeSession = undefined;
    }
    this.correctQs = this.questions.filter(q => q.userAnswer !== undefined && q.isValid === q.userAnswer);
    this.incorrectQs = this.questions.filter(q => q.userAnswer !== undefined && q.isValid !== q.userAnswer);
    this.unansweredQs = this.questions.filter(q => q.userAnswer === undefined);
    for (const q of this.questions) {
      if (q.isValid !== q.userAnswer) break;
      this.currentStreak.push(q);
    }
    let streak = [];
    for (const q of this.questions) {
      if (q.isValid !== q.userAnswer) {
        if (streak.length > this.longestStreak.length) this.longestStreak = [...streak];
        streak = [];
        continue;
      }
      streak.push(q);
    }
    if (streak.length > this.longestStreak.length) this.longestStreak = [...streak];
  }
  getMasteryMilestone(progress) {
    return progress.level >= 5 ? "Highest level (80–100%)" : `Level ${progress.level + 1} begins at ${progress.level * 20}%`;
  }
  startTraining(category) {
    this.sylSrv.playCategory(category, this.sessionMinutes);
  }
  resumeTraining() {
    this.sylSrv.play();
  }
  endTraining() {
    this.trainingService.clearSession();
    this.activeSession = undefined;
  }
  static {
    this.ɵfac = function StartComponent_Factory(t) {
      return new (t || StartComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_3__.SyllogimousService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_services_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_4__.ProgressAndPerformanceService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_services_training_service__WEBPACK_IMPORTED_MODULE_5__.TrainingService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
      type: StartComponent,
      selectors: [["app-start"]],
      decls: 110,
      vars: 35,
      consts: [["body", "", 2, "min-width", "320px", "padding-top", "3rem"], [1, "training-path", "mb-4"], [1, "training-hero", "mb-3"], [1, "small", "text-uppercase", "text-muted", "fw-bold"], [1, "mb-1"], [1, "mb-0", "text-muted"], [1, "streak-badge"], [1, "bi", "bi-fire"], ["class", "active-session mb-3", 4, "ngIf"], ["role", "tablist", "aria-label", "Training areas", 1, "training-area-tabs", "mb-3"], [1, "btn", 3, "click"], [1, "training-grid"], ["class", "training-node", 4, "ngFor", "ngForOf"], [1, "recommended-plan", "mt-3"], [1, "fw-bold", "mb-2"], [1, "bi", "bi-calendar-check", "me-1"], [1, "row", "g-2", "small"], [1, "col-md-6"], [1, "small", "text-muted", "mt-2"], [1, "list-group", "mb-4"], [1, "list-group-item", "flex-between"], [1, "text-muted"], [1, "bi", "bi-info-circle", "ms-1", 3, "ngbTooltip"], [1, "review-panel", "mb-4"], [1, "d-flex", "align-items-start", "gap-3"], [1, "bi", "bi-arrow-repeat", "fs-3", "text-warning"], [1, "flex-grow-1"], [1, "fw-bold"], ["class", "small text-muted", 4, "ngIf"], [1, "d-flex", "justify-content-between", "align-items-center", "mt-3"], [1, "btn", "btn-warning", 3, "disabled", "click"], [1, "text-center"], [1, "btn", "btn-outline-primary", 3, "click"], [1, "bi", "bi-gear"], ["footer", "", 1, "text-center", "d-flex", "justify-content-center", "gap-3"], [1, "btn", "btn-primary", 2, "width", "150px", 3, "click"], [1, "btn", "btn-outline-primary", 2, "width", "150px", 3, "click"], [1, "active-session", "mb-3"], [1, "d-flex", "gap-2"], [1, "btn", "btn-sm", "btn-outline-secondary", 3, "click"], [1, "btn", "btn-sm", "btn-primary", 3, "click"], [1, "training-node"], [1, "training-node-top"], [1, "training-icon"], [1, "bi"], [1, "d-flex", "justify-content-between", "align-items-start", "gap-2"], [1, "h6", "mb-1"], [1, "level-pill"], [1, "stars"], ["class", "bi bi-star-fill", 3, "filled", 4, "ngFor", "ngForOf"], [1, "small", "text-muted", "mb-2"], [1, "mastery-row"], [1, "progress", "flex-grow-1", 2, "height", "0.65rem"], [1, "progress-bar"], [1, "small", "text-muted", "mt-1"], ["class", "small text-muted mt-2", 4, "ngIf"], [1, "btn", "btn-primary", "w-100", "mt-3", 3, "click"], [1, "bi", "bi-play-fill"], [1, "bi", "bi-star-fill"], [1, "small", "text-muted"]],
      template: function StartComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "app-card")(1, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "app-progress-and-performance");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "section", 1)(4, "div", 2)(5, "div")(6, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, "Your training path");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "h2", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9, "Build one reasoning skill at a time");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "p", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11, "Short focused sessions, immediate feedback, and extra practice where your recent performance is weakest.");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](13, "i", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](15);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](17, "day streak");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](18, StartComponent_div_18_Template, 11, 4, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](19, "div", 9)(20, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StartComponent_Template_button_click_20_listener() {
            return ctx.activeTrainingArea = "recommended";
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](21, "Recommended");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](22, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StartComponent_Template_button_click_22_listener() {
            return ctx.activeTrainingArea = "relational";
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](23, "Relational Training");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](24, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StartComponent_Template_button_click_24_listener() {
            return ctx.activeTrainingArea = "formal";
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](25, "Formal Logic");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](26, "div", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](27, StartComponent_article_27_Template, 25, 15, "article", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](28, "div", 13)(29, "div", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](30, "i", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](31, " Recommended 4-day rotation");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](32, "div", 16)(33, "div", 17)(34, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](35, "Days 1 & 3:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](36, " Distinction (20m), then Comparison + Temporal (20m).");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](37, "div", 17)(38, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](39, "Days 2 & 4:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](40, " Spatial 2D (20m), then Spatial 3D (20m).");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](41, "div", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](42, "Aim for 30\u201360 minutes, 3\u20135 days per week. Rebalance time toward spatial or verbal categories based on your goal.");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](43, "ul", 19)(44, "li", 20)(45, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](46, "Tier");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](47, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](48);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](49, "small", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](50);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](51, "i", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](52, ")");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](53, "li", 20)(54, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](55, "Correct");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](56, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](57);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](58, "li", 20)(59, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](60, "Timeout");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](61, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](62);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](63, "li", 20)(64, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](65, "Incorrect");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](66, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](67);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](68, "li", 20)(69, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](70, "Longest Streak");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](71, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](72);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](73, "li", 20)(74, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](75, "Current Streak");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](76, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](77);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](78, "li", 20)(79, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](80, "Playtime Today");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](81, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](82);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](83, "li", 20)(84, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](85, "Playtime This Week");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](86, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](87);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](88, "div", 23)(89, "div", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](90, "i", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](91, "div", 26)(92, "div", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](93, "Mistake Lab");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](94, StartComponent_div_94_Template, 2, 0, "div", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](95, StartComponent_div_95_Template, 2, 0, "div", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](96, "div", 29)(97, "small", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](98);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](99, "button", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StartComponent_Template_button_click_99_listener() {
            return ctx.sylSrv.playReviewMode();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](100);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](101, "div", 31)(102, "a", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StartComponent_Template_a_click_102_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Settings]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](103, "i", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](104, " Settings ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](105, "div", 34)(106, "button", 35);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StartComponent_Template_button_click_106_listener() {
            return ctx.sylSrv.playArcadeMode();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](107, "Arcade");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](108, "button", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StartComponent_Template_button_click_108_listener() {
            return ctx.router.navigate([ctx.EnumScreens.PlaygroundMode]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](109, "Playground");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("active", ctx.trainingStreak > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.trainingStreak);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.activeSession && ctx.sylSrv.activeTrainingCategory);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("btn-primary", ctx.activeTrainingArea === "recommended")("btn-outline-primary", ctx.activeTrainingArea !== "recommended");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("btn-primary", ctx.activeTrainingArea === "relational")("btn-outline-primary", ctx.activeTrainingArea !== "relational");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("btn-primary", ctx.activeTrainingArea === "formal")("btn-outline-primary", ctx.activeTrainingArea !== "formal");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.visibleCategories);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](21);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate2"]("", ctx.sylSrv.tier, " ", ctx.sylSrv.score, " pts ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("(next ", ctx.nextTier, "");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngbTooltip", ctx.pointsRemaining + " pts left to this next level");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.correctQs.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.unansweredQs.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.incorrectQs.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.longestStreak.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.currentStreak.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.formatTime(ctx.timePlayedToday));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.formatTime(ctx.timePlayedThisWeek));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.reviewPending);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx.reviewPending);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate2"]("", ctx.reviewStats.mastered, " mastered \u00B7 ", ctx.reviewScheduled, " scheduled");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx.reviewPending);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate2"](" Review ", ctx.reviewPending, " ", ctx.reviewPending === 1 ? "mistake" : "mistakes", " ");
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_10__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgIf, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_11__.NgbTooltip, _components_card_card_component__WEBPACK_IMPORTED_MODULE_6__.CardComponent, _components_progress_and_performance_progress_and_performance_component__WEBPACK_IMPORTED_MODULE_7__.DailyProgressComponent],
      styles: ["[_nghost-%COMP%]     .list-group-item {\n    padding: 0.35rem 0.85rem;\n}\n\ninput[_ngcontent-%COMP%], label[_ngcontent-%COMP%] {\n    cursor: pointer;\n}\n.review-panel[_ngcontent-%COMP%] {\n    border: 1px solid rgba(var(--app-warning_600), 0.45);\n    border-radius: var(--border-radius_md);\n    background: rgba(var(--app-warning_100), 0.4);\n    padding: 1rem;\n}\n.training-hero[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 1rem;\n    padding: 1rem;\n    border: 1px solid rgba(var(--app-primary_200), 0.8);\n    border-radius: var(--border-radius_md);\n    background: linear-gradient(135deg, rgba(var(--app-blue_100), 0.55), rgba(var(--app-indigo_100), 0.45));\n}\n\n.streak-badge[_ngcontent-%COMP%] {\n    min-width: 92px;\n    display: grid;\n    grid-template-columns: auto auto;\n    justify-content: center;\n    align-items: center;\n    column-gap: 0.3rem;\n    padding: 0.65rem;\n    border: 1px solid rgba(var(--app-gray_300), 1);\n    border-radius: var(--border-radius_md);\n    background: rgba(var(--app-gray_0), 0.8);\n    color: rgba(var(--app-gray_500), 1);\n}\n\n.streak-badge.active[_ngcontent-%COMP%] { color: rgba(var(--app-orange_600), 1); }\n.streak-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { font-size: 1.4rem; }\n.streak-badge[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] { font-size: 1.35rem; }\n.streak-badge[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { grid-column: 1 / -1; text-align: center; font-size: 0.72rem; }\n\n.active-session[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 1rem;\n    padding: 0.8rem 1rem;\n    border: 1px solid rgba(var(--app-success_500), 0.55);\n    border-radius: var(--border-radius_md);\n    background: rgba(var(--app-green_100), 0.45);\n}\n\n.training-grid[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 0.85rem;\n}\n\n.training-node[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n    padding: 1rem;\n    border: 1px solid rgba(var(--app-gray_300), 1);\n    border-radius: var(--border-radius_md);\n    background: rgba(var(--app-gray_0), 0.92);\n    box-shadow: var(--shadow-xs);\n}\n\n.training-node-top[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: flex-start;\n    gap: 0.75rem;\n}\n\n.training-icon[_ngcontent-%COMP%] {\n    display: inline-grid;\n    place-items: center;\n    flex: 0 0 2.4rem;\n    width: 2.4rem;\n    height: 2.4rem;\n    border-radius: 50%;\n    color: rgba(var(--app-primary_700), 1);\n    background: rgba(var(--app-primary_100), 0.75);\n    font-size: 1.15rem;\n}\n\n.level-pill[_ngcontent-%COMP%] {\n    white-space: nowrap;\n    padding: 0.15rem 0.45rem;\n    border-radius: 999px;\n    background: rgba(var(--app-indigo_100), 0.75);\n    color: rgba(var(--app-indigo_800), 1);\n    font-size: 0.68rem;\n    font-weight: 800;\n}\n\n.stars[_ngcontent-%COMP%] {\n    display: flex;\n    gap: 0.18rem;\n    color: rgba(var(--app-gray_200), 1);\n    font-size: 0.78rem;\n}\n.stars[_ngcontent-%COMP%]   .filled[_ngcontent-%COMP%] { color: rgba(var(--app-yellow_600), 1); }\n\n.mastery-row[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 0.55rem;\n    margin-top: auto;\n}\n\n.recommended-plan[_ngcontent-%COMP%] {\n    padding: 1rem;\n    border: 1px dashed rgba(var(--app-primary_500), 0.65);\n    border-radius: var(--border-radius_md);\n    background: rgba(var(--app-primary_100), 0.22);\n}\n\n@media (max-width: 768px) {\n    .training-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n    .training-hero[_ngcontent-%COMP%], .active-session[_ngcontent-%COMP%] { align-items: stretch; flex-direction: column; }\n    .streak-badge[_ngcontent-%COMP%] { align-self: flex-start; }\n}\r\n.training-area-tabs[_ngcontent-%COMP%] { display: flex; gap: .5rem; flex-wrap: wrap; }\r\n.training-area-tabs[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] { flex: 1 1 145px; }"]
    });
  }
}

/***/ }),

/***/ 7018:
/*!************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/stats/accuracy-stats/accuracy-stats.component.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AccuracyStatsComponent": () => (/* binding */ AccuracyStatsComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/syllogimous/services/syllogimous.service */ 3943);


class AccuracyStatsComponent {
  constructor(sylSrv) {
    this.sylSrv = sylSrv;
    this.questions = [];
    this.correctQs = [];
    this.incorrectQs = [];
    this.unansweredQs = [];
    this.currentStreak = [];
    this.longestStreak = [];
  }
  ngOnInit() {
    this.questions = this.sylSrv.questions;
    this.correctQs = this.questions.filter(q => q.userAnswer !== undefined && q.isValid === q.userAnswer);
    this.incorrectQs = this.questions.filter(q => q.userAnswer !== undefined && q.isValid !== q.userAnswer);
    this.unansweredQs = this.questions.filter(q => q.userAnswer === undefined);
    for (const q of this.questions) {
      if (q.isValid !== q.userAnswer) {
        break;
      }
      this.currentStreak.push(q);
    }
    let streak = [];
    for (const q of this.questions) {
      if (q.isValid !== q.userAnswer) {
        if (streak.length > this.longestStreak.length) {
          this.longestStreak = [...streak];
        }
        streak = [];
        continue;
      }
      streak.push(q);
    }
    if (streak.length > this.longestStreak.length) {
      this.longestStreak = [...streak];
    }
  }
  static {
    this.ɵfac = function AccuracyStatsComponent_Factory(t) {
      return new (t || AccuracyStatsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_0__.SyllogimousService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: AccuracyStatsComponent,
      selectors: [["app-accuracy-stats"]],
      decls: 28,
      vars: 5,
      consts: [[1, "text-center"], [1, "list-group"], [1, "list-group-item", "flex-between"]],
      template: function AccuracyStatsComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "h2", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Accuracy");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "ul", 1)(3, "li", 2)(4, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Correct Answers");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "li", 2)(9, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, "Incorrect Answers");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "li", 2)(14, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15, "Unanswered Questions");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "li", 2)(19, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20, "Current Streak");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](22);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "li", 2)(24, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](25, "Longest Streak");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](26, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](27);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.correctQs.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.incorrectQs.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.unansweredQs.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.currentStreak.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.longestStreak.length);
        }
      }
    });
  }
}

/***/ }),

/***/ 3534:
/*!************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/stats/error-analysis/error-analysis.component.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ErrorAnalysisComponent": () => (/* binding */ ErrorAnalysisComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/syllogimous/services/syllogimous.service */ 3943);


class ErrorAnalysisComponent {
  constructor(sylSrv) {
    this.sylSrv = sylSrv;
    this.questions = [];
    this.mostCommonMistake = "No Mistakes Yet";
    this.leastCommonMistake = "No Mistakes Yet";
  }
  ngOnInit() {
    this.questions = this.sylSrv.questions;
    const typeMistakesCount = {};
    this.questions.filter(q => q.isValid !== q.userAnswer).forEach(q => {
      typeMistakesCount[q.type] = typeMistakesCount[q.type] || 0;
      typeMistakesCount[q.type]++;
    });
    const sorted = Object.entries(typeMistakesCount).sort((a, b) => a[1] - b[1]);
    if (sorted.length) {
      this.mostCommonMistake = sorted[sorted.length - 1][0];
      this.leastCommonMistake = sorted[0][0];
    }
  }
  static {
    this.ɵfac = function ErrorAnalysisComponent_Factory(t) {
      return new (t || ErrorAnalysisComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_0__.SyllogimousService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: ErrorAnalysisComponent,
      selectors: [["app-error-analysis"]],
      decls: 17,
      vars: 2,
      consts: [[1, "text-center"], [1, "list-group"], [1, "list-group-item", "align-items-center", "flex-between"]],
      template: function ErrorAnalysisComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "h2", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Error Analysis");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "ul", 1)(3, "li", 2)(4, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Most Common");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](6, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "Mistake Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "li", 2)(11, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12, "Least Common");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](13, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "Mistake Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](16);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.mostCommonMistake);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.leastCommonMistake);
        }
      }
    });
  }
}

/***/ }),

/***/ 5567:
/*!************************************************************!*\
  !*** ./src/app/syllogimous/pages/stats/stats.component.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StatsComponent": () => (/* binding */ StatsComponent)
/* harmony export */ });
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _services_stats_export_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/stats-export.service */ 1506);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);
/* harmony import */ var _accuracy_stats_accuracy_stats_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./accuracy-stats/accuracy-stats.component */ 7018);
/* harmony import */ var _error_analysis_error_analysis_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./error-analysis/error-analysis.component */ 3534);
/* harmony import */ var _tier_stats_tier_stats_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./tier-stats/tier-stats.component */ 1204);
/* harmony import */ var _time_based_stats_time_based_stats_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./time-based-stats/time-based-stats.component */ 7639);
/* harmony import */ var _type_based_stats_type_based_stats_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./type-based-stats/type-based-stats.component */ 7982);










class StatsComponent {
  constructor(router, statsExportService) {
    this.router = router;
    this.statsExportService = statsExportService;
    this.EnumScreens = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumScreens;
  }
  exportStats() {
    this.statsExportService.exportStats();
  }
  static {
    this.ɵfac = function StatsComponent_Factory(t) {
      return new (t || StatsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_services_stats_export_service__WEBPACK_IMPORTED_MODULE_1__.StatsExportService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
      type: StatsComponent,
      selectors: [["app-stats"]],
      decls: 16,
      vars: 0,
      consts: [["body", "", 1, "d-grid", "gap-5", "py-4", "px-md-3", 2, "min-width", "320px"], ["footer", "", 1, "playcard-toolbar"], [1, "btn", "btn-outline-primary", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "bi", "bi-download"]],
      template: function StatsComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "app-card")(1, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "app-tier-stats")(3, "app-accuracy-stats")(4, "app-time-based-stats")(5, "app-type-based-stats")(6, "app-error-analysis");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "div", 1)(8, "div")(9, "button", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StatsComponent_Template_button_click_9_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Start]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](10, "i", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11, " Start ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "div")(13, "button", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function StatsComponent_Template_button_click_13_listener() {
            return ctx.exportStats();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](14, "i", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](15, " Export CSV ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()();
        }
      },
      dependencies: [_components_card_card_component__WEBPACK_IMPORTED_MODULE_2__.CardComponent, _accuracy_stats_accuracy_stats_component__WEBPACK_IMPORTED_MODULE_3__.AccuracyStatsComponent, _error_analysis_error_analysis_component__WEBPACK_IMPORTED_MODULE_4__.ErrorAnalysisComponent, _tier_stats_tier_stats_component__WEBPACK_IMPORTED_MODULE_5__.TierStatsComponent, _time_based_stats_time_based_stats_component__WEBPACK_IMPORTED_MODULE_6__.TimeBasedStatsComponent, _type_based_stats_type_based_stats_component__WEBPACK_IMPORTED_MODULE_7__.TypeBasedStatsComponent]
    });
  }
}

/***/ }),

/***/ 1204:
/*!****************************************************************************!*\
  !*** ./src/app/syllogimous/pages/stats/tier-stats/tier-stats.component.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TierStatsComponent": () => (/* binding */ TierStatsComponent)
/* harmony export */ });
/* harmony import */ var src_app_syllogimous_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/syllogimous/constants/syllogimous.constants */ 9182);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/syllogimous/services/syllogimous.service */ 3943);



class TierStatsComponent {
  constructor(sylSrv) {
    this.sylSrv = sylSrv;
    this.TIER_SCORE_RANGES = src_app_syllogimous_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.TIER_SCORE_RANGES;
    this.tiers = Object.values(src_app_syllogimous_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumTiers);
    this.nextTier = src_app_syllogimous_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumTiers.Savant;
    this.pointsRemaining = 0;
  }
  ngOnInit() {
    const currTierIdx = this.tiers.findIndex(tier => tier === this.sylSrv.tier);
    this.nextTier = this.tiers[currTierIdx + 1] || "--";
    this.pointsRemaining = this.nextTier ? src_app_syllogimous_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.TIER_SCORE_RANGES[this.nextTier].minScore - this.sylSrv.score : 0;
  }
  static {
    this.ɵfac = function TierStatsComponent_Factory(t) {
      return new (t || TierStatsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__.SyllogimousService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: TierStatsComponent,
      selectors: [["app-tier-stats"]],
      decls: 23,
      vars: 4,
      consts: [[1, "text-center"], [1, "list-group"], [1, "list-group-item", "flex-between"]],
      template: function TierStatsComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "h2", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Tier");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "ul", 1)(3, "li", 2)(4, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Tier");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "li", 2)(9, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10, "Points Earned");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "li", 2)(14, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15, "Next Tier");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](17);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "li", 2)(19, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20, "Points Remaining to Next Tier");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.sylSrv.tier);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.sylSrv.score);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.nextTier);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.pointsRemaining);
        }
      }
    });
  }
}

/***/ }),

/***/ 7639:
/*!****************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/stats/time-based-stats/time-based-stats.component.ts ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TimeBasedStatsComponent": () => (/* binding */ TimeBasedStatsComponent)
/* harmony export */ });
/* harmony import */ var src_app_utils_date__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/utils/date */ 9322);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/syllogimous/services/syllogimous.service */ 3943);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);





function TimeBasedStatsComponent_div_26_ng_container_3_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ul", 11)(1, "li", 2)(2, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Average Time per Answer");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "li", 2)(8, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9, "Fastest Answer");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "li", 2)(14, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15, "Slowest Answer");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](18, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ps_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](6, 3, ctx_r5.timeBasedStats[ps_r4] ? ctx_r5.timeBasedStats[ps_r4].sum / (1000 * ctx_r5.timeBasedStats[ps_r4].count || 0) : 0, ".1-1"), " s");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](12, 6, (ctx_r5.timeBasedStats[ps_r4] == null ? null : ctx_r5.timeBasedStats[ps_r4].fastest) / 1000 || 0, ".1-1"), " s");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](18, 9, (ctx_r5.timeBasedStats[ps_r4] == null ? null : ctx_r5.timeBasedStats[ps_r4].slowest) / 1000 || 0, ".1-1"), " s");
  }
}
function TimeBasedStatsComponent_div_26_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "li", 8)(2, "a", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, TimeBasedStatsComponent_div_26_ng_container_3_ng_template_4_Template, 19, 12, "ng-template", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ps_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngbNavItem", ps_r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", ps_r4, " Ps");
  }
}
const _c0 = function () {
  return ["2", "3", "4", "5", "6+"];
};
function TimeBasedStatsComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div")(1, "ul", 4, 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("activeIdChange", function TimeBasedStatsComponent_div_26_Template_ul_activeIdChange_1_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8);
      const activeTab_r1 = restoredCtx.ngIf;
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](activeTab_r1.value = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](3, TimeBasedStatsComponent_div_26_ng_container_3_Template, 5, 2, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const activeTab_r1 = ctx.ngIf;
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreference"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("activeId", activeTab_r1.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction0"](3, _c0));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngbNavOutlet", _r2);
  }
}
const _c1 = function () {
  return {
    value: "2"
  };
};
class TimeBasedStatsComponent {
  constructor(sylSrv) {
    this.sylSrv = sylSrv;
    this.formatTime = src_app_utils_date__WEBPACK_IMPORTED_MODULE_0__.formatTime;
    this.questions = [];
    this.totalPlayTime = 0;
    this.avgAnswer = 0;
    this.fastestAnswer = 0;
    this.slowestAnswer = 0;
    this.questions = this.sylSrv.questions;
    this.timeBasedStats = {};
    for (const q of this.questions) {
      const ps = q.premises.length < 6 ? String(q.premises.length) : "6+";
      this.timeBasedStats[ps] = this.timeBasedStats[ps] || {
        sum: 0,
        count: 0,
        fastest: 0,
        slowest: 0
      };
      const dt = q.answeredAt - q.createdAt;
      this.totalPlayTime += dt;
      this.timeBasedStats[ps].sum += dt;
      this.timeBasedStats[ps].count += 1;
      if (q.userAnswer !== undefined) {
        if (this.fastestAnswer === 0 || dt < this.fastestAnswer) {
          this.fastestAnswer = dt;
        }
        if (this.slowestAnswer === 0 || dt > this.slowestAnswer) {
          this.slowestAnswer = dt;
        }
        if (this.timeBasedStats[ps].fastest === 0 || dt < this.timeBasedStats[ps].fastest) {
          this.timeBasedStats[ps].fastest = dt;
        }
        if (this.timeBasedStats[ps].slowest === 0 || dt > this.timeBasedStats[ps].slowest) {
          this.timeBasedStats[ps].slowest = dt;
        }
      }
    }
    console.log("Time based stats", this.timeBasedStats);
  }
  static {
    this.ɵfac = function TimeBasedStatsComponent_Factory(t) {
      return new (t || TimeBasedStatsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__.SyllogimousService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: TimeBasedStatsComponent,
      selectors: [["app-time-based-stats"]],
      decls: 27,
      vars: 15,
      consts: [[1, "text-center"], [1, "list-group", "mb-3"], [1, "list-group-item", "flex-between"], [4, "ngIf"], ["ngbNav", "", 1, "nav-tabs", 3, "activeId", "activeIdChange"], ["nav", "ngbNav"], [4, "ngFor", "ngForOf"], [1, "shadow-sm", "overflow-hidden", "border", "border-top-0", 3, "ngbNavOutlet"], [3, "ngbNavItem"], ["ngbNavLink", ""], ["ngbNavContent", ""], [1, "list-group", "list-group-flush"]],
      template: function TimeBasedStatsComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "h2", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Time-Based");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "ul", 1)(3, "li", 2)(4, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Total Play Time");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "li", 2)(9, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10, "Average Time per Answer");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](13, "number");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](14, "li", 2)(15, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](16, "Fastest Answer");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](18);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](19, "number");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "li", 2)(21, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22, "Slowest Answer");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](25, "number");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](26, TimeBasedStatsComponent_div_26_Template, 5, 4, "div", 3);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.formatTime(ctx.totalPlayTime));
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](13, 5, ctx.questions.length !== 0 ? ctx.totalPlayTime / (1000 * ctx.questions.length) : 0, ".1-1"), " s");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](19, 8, ctx.fastestAnswer / 1000 || 0, ".1-1"), " s");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](25, 11, ctx.slowestAnswer / 1000 || 0, ".1-1"), " s");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction0"](14, _c1));
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbNavContent, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbNav, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbNavItem, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbNavItemRole, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbNavLink, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbNavLinkBase, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__.NgbNavOutlet, _angular_common__WEBPACK_IMPORTED_MODULE_3__.DecimalPipe]
    });
  }
}

/***/ }),

/***/ 7982:
/*!****************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/stats/type-based-stats/type-based-stats.component.ts ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TypeBasedStatsComponent": () => (/* binding */ TypeBasedStatsComponent)
/* harmony export */ });
/* harmony import */ var src_app_syllogimous_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/syllogimous/constants/question.constants */ 6189);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/syllogimous/services/syllogimous.service */ 3943);
/* harmony import */ var src_app_syllogimous_services_stats_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/syllogimous/services/stats.service */ 1750);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);






function TypeBasedStatsComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 3)(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Type-Based");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "h4", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, "Play to see something here");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TypeBasedStatsComponent_div_0_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r3);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r2.sylSrv.playArcadeMode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6, " Play ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](7, "i", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
}
function TypeBasedStatsComponent_div_2_div_15_ng_container_3_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ul", 17)(1, "li", 9)(2, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Average Time per Answer");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "li", 9)(8, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "Fastest Answer");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "li", 9)(14, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, "Slowest Answer");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](18, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ps_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const type_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).$implicit;
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](6, 3, ctx_r10.typeBasedStats[type_r4].stats[ps_r9] ? ctx_r10.typeBasedStats[type_r4].stats[ps_r9].sum / (1000 * ctx_r10.typeBasedStats[type_r4].stats[ps_r9].count) || 0 : 0, ".1-1"), " s");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](12, 6, (ctx_r10.typeBasedStats[type_r4].stats[ps_r9] == null ? null : ctx_r10.typeBasedStats[type_r4].stats[ps_r9].fastest) / 1000 || 0, ".1-1"), " s");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](18, 9, (ctx_r10.typeBasedStats[type_r4].stats[ps_r9] == null ? null : ctx_r10.typeBasedStats[type_r4].stats[ps_r9].slowest) / 1000 || 0, ".1-1"), " s");
  }
}
function TypeBasedStatsComponent_div_2_div_15_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "li", 14)(2, "a", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](4, TypeBasedStatsComponent_div_2_div_15_ng_container_3_ng_template_4_Template, 19, 12, "ng-template", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ps_r9 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngbNavItem", ps_r9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", ps_r9, " Ps");
  }
}
function TypeBasedStatsComponent_div_2_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div")(1, "ul", 11, 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("activeIdChange", function TypeBasedStatsComponent_div_2_div_15_Template_ul_activeIdChange_1_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r14);
      const tabInfo_r6 = restoredCtx.ngIf;
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](tabInfo_r6.initial = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](3, TypeBasedStatsComponent_div_2_div_15_ng_container_3_Template, 5, 2, "ng-container", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const tabInfo_r6 = ctx.ngIf;
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵreference"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("activeId", tabInfo_r6.initial);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", tabInfo_r6.premises);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngbNavOutlet", _r7);
  }
}
const _c0 = function () {
  return ["2", "3", "4", "5", "6+"];
};
const _c1 = function (a1) {
  return {
    initial: "2",
    premises: a1
  };
};
function TypeBasedStatsComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div")(1, "h2", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "ul", 8)(4, "li", 9)(5, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6, "Completed Questions");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "li", 9)(10, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11, "Accuracy");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](14, "percent");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](15, TypeBasedStatsComponent_div_2_div_15_Template, 5, 3, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const type_r4 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](type_r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r1.typeBasedStats[type_r4].completed);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](14, 4, ctx_r1.typeBasedStats[type_r4].accuracy));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](7, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](6, _c0)));
  }
}
class TypeBasedStatsComponent {
  constructor(sylSrv, statsService) {
    this.sylSrv = sylSrv;
    this.statsService = statsService;
    this.EnumQuestionType = src_app_syllogimous_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType;
    const {
      types,
      typeBasedStats
    } = this.statsService.calcStats();
    this.types = types;
    this.typeBasedStats = typeBasedStats;
  }
  static {
    this.ɵfac = function TypeBasedStatsComponent_Factory(t) {
      return new (t || TypeBasedStatsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_syllogimous_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__.SyllogimousService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_syllogimous_services_stats_service__WEBPACK_IMPORTED_MODULE_2__.StatsService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: TypeBasedStatsComponent,
      selectors: [["app-type-based-stats"]],
      decls: 3,
      vars: 2,
      consts: [["class", "card p-3 rounded text-center", 4, "ngIf"], [1, "d-grid", "gap-5"], [4, "ngFor", "ngForOf"], [1, "card", "p-3", "rounded", "text-center"], [1, "my-3"], [1, "btn", "btn-lg", "btn-primary", 3, "click"], [1, "bi", "bi-play-fill"], [1, "text-center"], [1, "list-group", "my-3"], [1, "list-group-item", "flex-between"], [4, "ngIf"], ["ngbNav", "", 1, "nav-tabs", 3, "activeId", "activeIdChange"], ["nav", "ngbNav"], [1, "shadow-sm", "overflow-hidden", "border", "border-top-0", 3, "ngbNavOutlet"], [3, "ngbNavItem"], ["ngbNavLink", ""], ["ngbNavContent", ""], [1, "list-group", "list-group-flush"]],
      template: function TypeBasedStatsComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, TypeBasedStatsComponent_div_0_Template, 8, 0, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, TypeBasedStatsComponent_div_2_Template, 16, 9, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.types.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.types);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__.NgbNavContent, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__.NgbNav, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__.NgbNavItem, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__.NgbNavItemRole, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__.NgbNavLink, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__.NgbNavLinkBase, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__.NgbNavOutlet, _angular_common__WEBPACK_IMPORTED_MODULE_4__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_4__.PercentPipe]
    });
  }
}

/***/ }),

/***/ 1388:
/*!**************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tiers-matrix/tiers-matrix.component.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TiersMatrixComponent": () => (/* binding */ TiersMatrixComponent)
/* harmony export */ });
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);





function TiersMatrixComponent_ng_container_12_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TiersMatrixComponent_ng_container_12_ng_container_2_Template_span_click_1_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r8);
      const j_r5 = restoredCtx.index;
      const i_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().index;
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r6.showDetails(i_r2, j_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const numOfPremises_r4 = ctx.$implicit;
    const j_r5 = ctx.index;
    const i_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().index;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("cell-selected", i_r2 === ctx_r3.cellSelI && j_r5 === ctx_r3.cellSelJ);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngClass", "question-type-" + j_r5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](numOfPremises_r4);
  }
}
function TiersMatrixComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, TiersMatrixComponent_ng_container_12_ng_container_2_Template, 3, 4, "ng-container", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const i_r2 = ctx.index;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("current-tier", i_r2 === ctx_r0.userTierIdx);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngClass", "tier-" + i_r2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", item_r1[1]);
  }
}
class TiersMatrixComponent {
  constructor(sylSrv) {
    this.sylSrv = sylSrv;
    this.TIERS_MATRIX = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.TIERS_MATRIX;
    this.entriesOfMatrix = Object.entries(_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.TIERS_MATRIX);
    this.userTierIdx = 0;
    this.tier = "--click below--";
    this.questionType = "--click below--";
    this.cellSelI = -1;
    this.cellSelJ = -1;
    this.userTierIdx = Math.max(0, _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.ORDERED_TIERS.findIndex(t => t === sylSrv.tier));
  }
  showDetails(i, j) {
    this.cellSelI = i;
    this.cellSelJ = j;
    this.tier = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.ORDERED_TIERS.find((_, _i) => _i === i) || "";
    this.questionType = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.ORDERED_QUESTION_TYPES.find((_, _j) => _j === j) || "";
  }
  static {
    this.ɵfac = function TiersMatrixComponent_Factory(t) {
      return new (t || TiersMatrixComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__.SyllogimousService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: TiersMatrixComponent,
      selectors: [["app-tiers-matrix"]],
      decls: 13,
      vars: 3,
      consts: [["body", ""], [1, "mb-3"], [1, "matrix"], [4, "ngFor", "ngForOf"], [3, "ngClass"], [3, "ngClass", "click"]],
      template: function TiersMatrixComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "app-card")(1, "div", 0)(2, "div", 1)(3, "div")(4, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "Tier");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div")(8, "b");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "Question Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](12, TiersMatrixComponent_ng_container_12_Template, 3, 4, "ng-container", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx.tier, "");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx.questionType, "");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.entriesOfMatrix);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _components_card_card_component__WEBPACK_IMPORTED_MODULE_2__.CardComponent],
      styles: [".tier-0[_ngcontent-%COMP%] {\n  background-color: rgba(232, 245, 233, 0.1333333333);\n}\n\n.tier-1[_ngcontent-%COMP%] {\n  background-color: rgba(200, 230, 201, 0.1333333333);\n}\n\n.tier-2[_ngcontent-%COMP%] {\n  background-color: rgba(165, 214, 167, 0.1333333333);\n}\n\n.tier-3[_ngcontent-%COMP%] {\n  background-color: rgba(129, 199, 132, 0.1333333333);\n}\n\n.tier-4[_ngcontent-%COMP%] {\n  background-color: rgba(102, 187, 106, 0.1333333333);\n}\n\n.tier-5[_ngcontent-%COMP%] {\n  background-color: rgba(76, 175, 80, 0.1333333333);\n}\n\n.tier-6[_ngcontent-%COMP%] {\n  background-color: rgba(255, 235, 59, 0.1333333333);\n}\n\n.tier-7[_ngcontent-%COMP%] {\n  background-color: rgba(255, 213, 79, 0.1333333333);\n}\n\n.tier-8[_ngcontent-%COMP%] {\n  background-color: rgba(255, 183, 77, 0.1333333333);\n}\n\n.tier-9[_ngcontent-%COMP%] {\n  background-color: rgba(255, 152, 0, 0.1333333333);\n}\n\n.tier-10[_ngcontent-%COMP%] {\n  background-color: rgba(245, 124, 0, 0.1333333333);\n}\n\n.tier-11[_ngcontent-%COMP%] {\n  background-color: rgba(230, 74, 25, 0.1333333333);\n}\n\n.tier-12[_ngcontent-%COMP%] {\n  background-color: rgba(229, 115, 115, 0.1333333333);\n}\n\n.tier-13[_ngcontent-%COMP%] {\n  background-color: rgba(239, 83, 80, 0.1333333333);\n}\n\n.tier-14[_ngcontent-%COMP%] {\n  background-color: rgba(211, 47, 47, 0.1333333333);\n}\n\n.tier-15[_ngcontent-%COMP%] {\n  background-color: rgba(183, 28, 28, 0.1333333333);\n}\n\n.question-type-0[_ngcontent-%COMP%] {\n  color: #2ecc71;\n}\n\n.question-type-1[_ngcontent-%COMP%] {\n  color: #27ae60;\n}\n\n.question-type-2[_ngcontent-%COMP%] {\n  color: #16a085;\n}\n\n.question-type-3[_ngcontent-%COMP%] {\n  color: #f1c40f;\n}\n\n.question-type-4[_ngcontent-%COMP%] {\n  color: #f39c12;\n}\n\n.question-type-5[_ngcontent-%COMP%] {\n  color: #e67e22;\n}\n\n.question-type-6[_ngcontent-%COMP%] {\n  color: #d35400;\n}\n\n.question-type-7[_ngcontent-%COMP%] {\n  color: #e74c3c;\n}\n\n.question-type-8[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n\n.question-type-9[_ngcontent-%COMP%] {\n  color: #9b59b6;\n}\n\n.question-type-10[_ngcontent-%COMP%] {\n  color: #8e44ad;\n}\n\n.question-type-11[_ngcontent-%COMP%] {\n  color: #34495e;\n}\n\n.question-type-12[_ngcontent-%COMP%] {\n  color: #2c3e50;\n}\n\nspan[class^=question-type][_ngcontent-%COMP%] {\n  display: inline-grid;\n  width: 4.375vmin;\n  height: 3.5vmin;\n  place-items: center;\n  cursor: pointer;\n}\nspan[class^=question-type][_ngcontent-%COMP%]:hover {\n  box-shadow: inset 0 0 0 2px;\n}\n\n.current-tier[_ngcontent-%COMP%] {\n  box-shadow: inset 0 0 0 2px #f00;\n}\n\n.cell-selected[_ngcontent-%COMP%] {\n  box-shadow: inset 0 0 0 2px;\n}\n\n.matrix[_ngcontent-%COMP%] {\n  font-size: 2.5vmin;\n  line-height: 1.18;\n  border: 1px solid;\n  border-radius: 0.25rem;\n  box-shadow: 6px 6px;\n}\n\n@media (max-width: 768px) {\n  span[class^=question-type][_ngcontent-%COMP%] {\n    width: 7vmin;\n    height: 5.6vmin;\n  }\n  .matrix[_ngcontent-%COMP%] {\n    font-size: 4.5vmin;\n  }\n}"]
    });
  }
}

/***/ }),

/***/ 4490:
/*!*************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/analogy/analogy.component.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialAnalogyComponent": () => (/* binding */ TutorialAnalogyComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialAnalogyComponent {
  static {
    this.ɵfac = function TutorialAnalogyComponent_Factory(t) {
      return new (t || TutorialAnalogyComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialAnalogyComponent,
      selectors: [["app-tutorial-analogy"]],
      decls: 37,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialAnalogyComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Analogy");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Each analogy question begins with a set of statements that define the relationships between different items. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Brush is the same as Desk");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Desk is opposite of Bread");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "Skirt is opposite of Heart");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "Bread is the same as Skirt");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "After reviewing the relationships, you'll be presented with an analogy that you need to evaluate. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "p")(16, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "Conclusion:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, " \"Heart to Bread is the same as Skirt to Desk.\"");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "Based on your analysis, click the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, " button if you believe the given relationship is correct or the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, " button if you think it is not.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](30, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](33, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](35, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 1511:
/*!***********************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/binary/binary.component.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialBinaryComponent": () => (/* binding */ TutorialBinaryComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialBinaryComponent {
  static {
    this.ɵfac = function TutorialBinaryComponent_Factory(t) {
      return new (t || TutorialBinaryComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialBinaryComponent,
      selectors: [["app-tutorial-binary"]],
      decls: 40,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialBinaryComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Binary");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Each binary question starts with a set of relationships between different items. Here\u2019s an example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Jaw is same as Foot");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Foot is opposite of Barbie");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "No Violin is Cashier");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "All Violin is Paint");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "Jaw is same as Barbie");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16, "Now, consider the following conclusion:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "blockquote");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, "\"Jaw is same as Barbie ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "em");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "or");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, " No Cashier is Paint\"");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, "Based on your analysis, click the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, " button if you believe the given relationship is correct or the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, " button if you think it is not.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](33, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](34, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](39, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 4706:
/*!***************************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/circular-arrangement/circular-arrangement.component.ts ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialCircularArrangementComponent": () => (/* binding */ TutorialCircularArrangementComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialCircularArrangementComponent {
  static {
    this.ɵfac = function TutorialCircularArrangementComponent_Factory(t) {
      return new (t || TutorialCircularArrangementComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialCircularArrangementComponent,
      selectors: [["app-tutorial-circular-arrangement"]],
      decls: 29,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialCircularArrangementComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Circular Arrangement");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Each question presents a set of circular arrangement relationships. For instance:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Sand is to the right of Kangaroo");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Cello is to the immediate right of Sand");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "To solve the puzzle, arrange the subjects in a circle based on the provided premises.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "If the conclusion is \"Kangaroo is to the immediate left of Cello,\" and your arrangement shows that \"Kangaroo\" is directly to the left of \"Cello\", then you would click ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, ". If not, click ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, ".");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](27, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 9929:
/*!***********************************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/comparison-chronological/comparison-chronological.component.ts ***!
  \***********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialComparisonChronologicalComponent": () => (/* binding */ TutorialComparisonChronologicalComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialComparisonChronologicalComponent {
  static {
    this.ɵfac = function TutorialComparisonChronologicalComponent_Factory(t) {
      return new (t || TutorialComparisonChronologicalComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialComparisonChronologicalComponent,
      selectors: [["app-tutorial-comparison-chronological"]],
      decls: 34,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialComparisonChronologicalComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Comparison Chronological");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Comparison chronological questions have a series of premises that describe the relative order of items. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Knife is after Shoulder");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Knife is before Hostel");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "Desktop is after Hostel");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "You may be asked to verify a statement like \"Is the Knife correctly positioned after the Desktop?\" Given the premises, you would determine that this sequence is ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, ".");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "After selecting ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](18, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, " or ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, ", you'll receive feedback, allowing you to see if your reasoning was correct.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](27, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](30, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](31, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](33, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 9035:
/*!***************************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/comparison-numerical/comparison-numerical.component.ts ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialComparisonNumericalComponent": () => (/* binding */ TutorialComparisonNumericalComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialComparisonNumericalComponent {
  static {
    this.ɵfac = function TutorialComparisonNumericalComponent_Factory(t) {
      return new (t || TutorialComparisonNumericalComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialComparisonNumericalComponent,
      selectors: [["app-tutorial-comparison-numerical"]],
      decls: 30,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialComparisonNumericalComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Comparison Numerical");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Each question presents you with a set of comparisons between different items. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Sea is more than Turtle");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Wrist is less than Turtle");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "You will need to determine if the conclusion is logically valid based on the relationships given. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p")(12, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "Conclusion:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, " \"Wrist is less than Sea.\"");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16, "Based on the comparisons (Wrist < Turtle < Sea), this conclusion would be ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19, ".");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 9400:
/*!*************************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/direction3D-spatial/direction3D-spatial.component.ts ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialDirection3DSpatialComponent": () => (/* binding */ TutorialDirection3DSpatialComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialDirection3DSpatialComponent {
  static {
    this.ɵfac = function TutorialDirection3DSpatialComponent_Factory(t) {
      return new (t || TutorialDirection3DSpatialComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialDirection3DSpatialComponent,
      selectors: [["app-tutorial-direction3D-spatial"]],
      decls: 38,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialDirection3DSpatialComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Direction3D Spatial");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Each Direction3D Spatial question presents a set of spatial relationships between different objects. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Musician is on the same level and one step West of Bar");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Cab is one level below, one step North and one step East of Musician");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "After understanding each object's relative position, you may be asked to verify a specific relationship between two or more objects. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p")(12, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "Conclusion:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, " \"Bar is one level above and two steps South of Cab\"");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16, "Click the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19, " button if the relationship is correct or the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, " button if you think it is not.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24, "In this specific example the correct answer is ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](27, ", as \"Bar\" is only one step South of \"Cab.\"");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](34, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](37, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 4962:
/*!***************************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/direction3D-temporal/direction3D-temporal.component.ts ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialDirection3DTemporalComponent": () => (/* binding */ TutorialDirection3DTemporalComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialDirection3DTemporalComponent {
  static {
    this.ɵfac = function TutorialDirection3DTemporalComponent_Factory(t) {
      return new (t || TutorialDirection3DTemporalComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialDirection3DTemporalComponent,
      selectors: [["app-tutorial-direction3D-temporal"]],
      decls: 38,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialDirection3DTemporalComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Direction3D Temporal");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Each Direction3D Temporal question presents a series of statements that describe the relative positions of objects. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Pie is one hour before and one step West of Trap");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Trap is at the same time, one step North and one step East of Devil");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "After understanding each object's position and their relations to each other, you need to test a conclusion. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p")(12, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "Conclusion:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, " \"Pie is one hour before and one step North of Devil\"");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16, "Click the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19, " button if the relationship is correct or the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, " button if you think it is not.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24, "In this specific example the correct answer is ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](27, ".");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](34, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](37, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 8538:
/*!*****************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/direction/direction.component.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialDirectionComponent": () => (/* binding */ TutorialDirectionComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialDirectionComponent {
  static {
    this.ɵfac = function TutorialDirectionComponent_Factory(t) {
      return new (t || TutorialDirectionComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialDirectionComponent,
      selectors: [["app-tutorial-direction"]],
      decls: 32,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialDirectionComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Direction");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Each question will present a series of directional relationships. These premises describe where one object is located in relation to another. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Rainbow is two steps North and one step West of Violinist");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Violinist is two steps South of Pet");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "If the question provides a conclusion like \"Pet is two steps East of Rainbow,\" and your map shows that \"Pet\" is indeed two steps East of \"Rainbow,\" click ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, " otherwise click ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16, ".");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, "In this specific example you would click ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, " because \"Pet\" is only one step East of \"Rainbow.\"");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](30, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 35:
/*!*********************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/distinction/distinction.component.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialDistinctionComponent": () => (/* binding */ TutorialDistinctionComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialDistinctionComponent {
  static {
    this.ɵfac = function TutorialDistinctionComponent_Factory(t) {
      return new (t || TutorialDistinctionComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialDistinctionComponent,
      selectors: [["app-tutorial-distinction"]],
      decls: 37,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialDistinctionComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Distinction");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Distinction questions begin with a set of premises that define the relationships between various items. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Mango is the same as Glass");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Herbs is the same as Mango");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "Glass is the same as Shower");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "Herbs is opposite of Shower");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "Based on your analysis, the game might ask you to evaluate a statement like:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "p")(16, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "Conclusion:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, " \"Mango is opposite of Shower.\"");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "Based on your analysis, click the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, " button if you believe the given relationship is correct or the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, " button if you think it is not.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](30, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](33, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](35, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 8827:
/*!***************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/graph-matching/graph-matching.component.ts ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialGraphMatchingComponent": () => (/* binding */ TutorialGraphMatchingComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialGraphMatchingComponent {
  static {
    this.ɵfac = function TutorialGraphMatchingComponent_Factory(t) {
      return new (t || TutorialGraphMatchingComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialGraphMatchingComponent,
      selectors: [["app-tutorial-graph-matching"]],
      decls: 36,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialGraphMatchingComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Graph Matching");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "First, visualize the graph from the premises:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Eave originates from Leaves");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Clothes originate from Eave");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "Next, visualize the graph for the conclusion:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "ul")(12, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "Panther leads to Wander");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, "Wander leads to Bell");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "Examine whether the two graphs are isomorphic. This means checking for a one-to-one correspondence between their vertices and edges that maintains connectivity.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](18, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19, "If the premise and conclusion graphs match structurally, click the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, " button. Otherwise, click the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, " button.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](27, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](30, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](31, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](34, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](35, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 4623:
/*!***********************************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/linear-arrangement/linear-arrangement.component.ts ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialLinearArrangementComponent": () => (/* binding */ TutorialLinearArrangementComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialLinearArrangementComponent {
  static {
    this.ɵfac = function TutorialLinearArrangementComponent_Factory(t) {
      return new (t || TutorialLinearArrangementComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialLinearArrangementComponent,
      selectors: [["app-tutorial-linear-arrangement"]],
      decls: 29,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialLinearArrangementComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Linear Arrangement");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Each question has a series of linear arrangement relationships. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Chicken is to the immediate right of Cinema");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Bike is to the immediate right of Chicken");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "To solve the puzzle, arrange the subjects linearly based on the premises.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "If the conclusion is like \"Cinema is to the immediate left of Bike,\" and your arrangement shows that \"Cinema\" is to the left of \"Chicken\", you would click ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, ". If the statement accurately reflects your arrangement, click ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, ".");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](27, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      }
    });
  }
}

/***/ }),

/***/ 8594:
/*!*****************************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/syllogism/syllogism.component.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialSyllogismComponent": () => (/* binding */ TutorialSyllogismComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class TutorialSyllogismComponent {
  static {
    this.ɵfac = function TutorialSyllogismComponent_Factory(t) {
      return new (t || TutorialSyllogismComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: TutorialSyllogismComponent,
      selectors: [["app-tutorial-syllogism"]],
      decls: 62,
      vars: 0,
      consts: [[1, "is-negated"]],
      template: function TutorialSyllogismComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "How to Play Syllogism");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Each syllogism question starts with a set of premises. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ul")(5, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Some Planet is Soup");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "No Freezer is Turtle");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "No Freezer is Planet");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "All Turtle is Planet");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "The game will present a conclusion that you must evaluate based on the premises. For example:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "p")(16, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "Conclusion:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, " \"Some Freezer is Soup.\"");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "Once you\u2019ve analyzed the premises and the conclusion, click the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "True");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, " button if you believe the conclusion logically follows from the premises, or the ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "False");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, " button if it does not.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, "The ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](30, "Inversion");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, " Cue");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](33, "Whenever you encounter a phrase highlighted in ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](35, "red");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, ", it's an indication that you need to think inversely about the information presented.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "ul")(38, "li")(39, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](40, "is");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](41, " is equivalent to ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](42, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](43, "is not");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "li")(45, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](46, "is not");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](47, " is equivalent to ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](48, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](49, "is");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](50, "li")(51, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](52, "All");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](53, " is equivalent to ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](54, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](55, "No");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](56, "li")(57, "span", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](58, "No");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](59, " is equivalent to ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](60, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](61, "All");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        }
      }
    });
  }
}

/***/ }),

/***/ 7885:
/*!******************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorial/tutorial.component.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialComponent": () => (/* binding */ TutorialComponent)
/* harmony export */ });
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);






function TutorialComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 4)(1, "div")(2, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "input", 6, 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "label", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6, " Don't show anymore ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div")(8, "button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TutorialComponent_div_3_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r5);
      const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵreference"](4);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r4.sylSrv.skipTutorial(_r3.checked));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "Skip Tutorial");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
}
function TutorialComponent_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 4)(1, "div")(2, "button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function TutorialComponent_ng_template_4_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r7);
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r6.router.navigate([ctx_r6.EnumScreens.Tutorials]));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "i", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, " Tutorials ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
}
class TutorialComponent {
  constructor(sylSrv, router) {
    this.sylSrv = sylSrv;
    this.router = router;
    this.EnumScreens = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_0__.EnumScreens;
    this.showBack = false;
    const navigation = this.router.getCurrentNavigation();
    this.showBack = navigation?.extras.state?.data?.showBack;
    console.log("Show back", this.showBack);
  }
  static {
    this.ɵfac = function TutorialComponent_Factory(t) {
      return new (t || TutorialComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_1__.SyllogimousService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: TutorialComponent,
      selectors: [["app-tutorial"]],
      decls: 6,
      vars: 2,
      consts: [["body", "", 1, "py-3", "px-md-3"], [1, "d-none"], ["footer", "", "class", "playcard-toolbar", 4, "ngIf", "ngIfElse"], ["showBackTemplate", ""], ["footer", "", 1, "playcard-toolbar"], [1, "form-check"], ["type", "checkbox", "value", "", "id", "dontShowAnymore", 1, "form-check-input"], ["dontShowAnymore", ""], ["for", "dontShowAnymore", 1, "form-check-label"], [1, "btn", "btn-outline-primary", 3, "click"], [1, "bi", "bi-arrow-left"]],
      template: function TutorialComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "app-card")(1, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "router-outlet", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](3, TutorialComponent_div_3_Template, 10, 0, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](4, TutorialComponent_ng_template_4_Template, 5, 0, "ng-template", null, 3, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵreference"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.showBack)("ngIfElse", _r1);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterOutlet, _components_card_card_component__WEBPACK_IMPORTED_MODULE_2__.CardComponent]
    });
  }
}

/***/ }),

/***/ 3652:
/*!********************************************************************!*\
  !*** ./src/app/syllogimous/pages/tutorials/tutorials.component.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TutorialsComponent": () => (/* binding */ TutorialsComponent)
/* harmony export */ });
/* harmony import */ var _constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../constants/local-storage.constants */ 6376);
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../constants/syllogimous.constants */ 9182);
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../constants/question.constants */ 6189);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _services_syllogimous_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/syllogimous.service */ 3943);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../components/card/card.component */ 8640);








function TutorialsComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 6)(1, "h3", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, "Play to discover question types");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function TutorialsComponent_div_2_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r3);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r2.sylSrv.playArcadeMode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4, " Play ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](5, "i", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
}
function TutorialsComponent_div_3_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "button", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function TutorialsComponent_div_3_button_4_Template_button_click_0_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r7);
      const type_r5 = restoredCtx.$implicit;
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r6.navTo(type_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const type_r5 = ctx.$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("d-none", !ctx_r4.seenQs[type_r5]);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](type_r5);
  }
}
function TutorialsComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div")(1, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, "If you need a refresher tutorial, just click any of the items below to navigate to the tutorial page.");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, TutorialsComponent_div_3_button_4_Template, 2, 3, "button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r1.questionTypes);
  }
}
class TutorialsComponent {
  constructor(sylSrv, router) {
    this.sylSrv = sylSrv;
    this.router = router;
    this.EnumScreens = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_1__.EnumScreens;
    this.EnumQuestionType = _constants_question_constants__WEBPACK_IMPORTED_MODULE_2__.EnumQuestionType;
    this.questionTypes = [];
    this.questions = [];
    this.seenQs = {};
    this.questionTypes = Object.values(_constants_question_constants__WEBPACK_IMPORTED_MODULE_2__.EnumQuestionType);
  }
  ngOnInit() {
    const history = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_HISTORY);
    if (history) {
      this.questions = JSON.parse(history).reverse();
      this.seenQs = this.questions.reduce((acc, curr) => (acc[curr.type] = true, acc), {});
    }
  }
  navTo(type) {
    this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_1__.EnumScreens.Tutorial, type], {
      state: {
        data: {
          showBack: true
        }
      }
    });
  }
  static {
    this.ɵfac = function TutorialsComponent_Factory(t) {
      return new (t || TutorialsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_services_syllogimous_service__WEBPACK_IMPORTED_MODULE_3__.SyllogimousService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
      type: TutorialsComponent,
      selectors: [["app-tutorials"]],
      decls: 9,
      vars: 2,
      consts: [["body", "", 1, "py-3", "px-md-3"], ["class", "text-center", 4, "ngIf"], [4, "ngIf"], ["footer", "", 1, "playcard-toolbar"], [1, "btn", "btn-outline-primary", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "text-center"], [1, "mb-3"], [1, "btn", "btn-lg", "btn-primary", 3, "click"], [1, "bi", "bi-play-fill"], [1, "text-center", "lead", 2, "margin-bottom", "2rem"], [1, "d-grid", "gap-2"], ["class", "btn btn-outline-primary", 3, "d-none", "click", 4, "ngFor", "ngForOf"]],
      template: function TutorialsComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "app-card")(1, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](2, TutorialsComponent_div_2_Template, 6, 0, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](3, TutorialsComponent_div_3_Template, 5, 1, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "div", 3)(5, "div")(6, "button", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function TutorialsComponent_Template_button_click_6_listener() {
            return ctx.router.navigate([ctx.EnumScreens.Start]);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](7, "i", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](8, " Start ");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx.questions.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.questions.length);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _components_card_card_component__WEBPACK_IMPORTED_MODULE_4__.CardComponent],
      styles: ["[body][_ngcontent-%COMP%] {\n    width: 100%;\n}\n\n[body][_ngcontent-%COMP%]     .accordion-button:focus {\n    box-shadow: none;\n}"]
    });
  }
}

/***/ }),

/***/ 5347:
/*!*************************************************************!*\
  !*** ./src/app/syllogimous/services/explanation.service.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ExplanationService": () => (/* binding */ ExplanationService)
/* harmony export */ });
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../constants/question.constants */ 6189);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 4650);


function subjects(value) {
  const html = Array.isArray(value) ? value.join(" ") : value;
  return [...html.matchAll(/<span class="subject">(.*?)<\/span>/g)].map(match => match[1]);
}
function plain(value) {
  const html = Array.isArray(value) ? value.join("; ") : value;
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}
class ExplanationService {
  attach(question) {
    question.errorCategory = this.classify(question);
    if (question.explanationSteps?.length) return question;
    question.explanationSteps = this.explain(question);
    return question;
  }
  classify(question) {
    if (question.userAnswer === undefined) return "Time expired / working-memory overload";
    const categories = {
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Distinction]: "Same/opposite parity",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonNumerical]: "Order reversal or transitivity",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonChronological]: "Temporal order reversal",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Syllogism]: "Quantifier or converse confusion",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LinearArrangement]: "Ordering or adjacency",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CircularArrangement]: "Circular distance or opposition",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction]: "2D direction tracking",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DSpatial]: "3D direction tracking",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DTemporal]: "Space-time tracking",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.GraphMatching]: "Structural isomorphism",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Analogy]: "Relation mapping",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Binary]: "Boolean operator evaluation",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PropositionalLogic]: "Propositional operator evaluation",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTables]: "Truth-table classification",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ArgumentValidity]: "Entailment or converse fallacy",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PredicateLogic]: "Predicate-chain or converse error",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ConstraintSatisfaction]: "Constraint propagation",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.SetLogic]: "Subset direction or transitivity",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.RelationProperties]: "Relation-property misuse",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ModalLogic]: "Necessary versus possible",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.EpistemicLogic]: "Knowledge versus possibility",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CounterfactualLogic]: "Intervention versus observation",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.InconsistencyDetection]: "Contradiction detection",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CodeBreaking]: "Code candidate elimination",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.StateMachines]: "Sequential state tracking",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LogicalPlanning]: "Action precondition or reachability",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTellers]: "Truth-teller assignment",
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Counterexamples]: "Counterexample definition"
    };
    return categories[question.type] || "Logical inference";
  }
  explain(question) {
    switch (question.type) {
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Distinction:
        return this.explainDistinction(question);
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonNumerical:
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonChronological:
        return this.explainComparison(question);
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction:
        return this.explainCoordinates(question, false);
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DSpatial:
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Direction3DTemporal:
        return this.explainCoordinates(question, true);
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LinearArrangement:
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CircularArrangement:
        return question.rule ? [`The constraints produce the reference order: ${question.rule}.`, `Comparing that order with “${plain(question.conclusion)}” gives ${question.isValid ? "TRUE" : "FALSE"}.`] : this.safeFallback(question);
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.GraphMatching:
        return this.explainGraph(question);
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Binary:
        {
          const proof = question.proofData || {};
          return proof.operator ? [`The left component evaluates to ${proof.left}.`, `The right component evaluates to ${proof.right}.`, `${proof.operator} applied to those values evaluates to ${question.isValid}.`] : this.safeFallback(question);
        }
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Syllogism:
        return this.explainSyllogism(question);
      case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Analogy:
        return [`The solver reduces each pair to its underlying relation (parity, order, direction, or distance).`, `The two relation signatures are ${question.isValid ? "compatible with" : "incompatible with"} the stated alike/unlike conclusion.`];
      default:
        return this.safeFallback(question);
    }
  }
  explainDistinction(question) {
    const target = subjects(question.conclusion);
    if (target.length < 2) return this.safeFallback(question);
    const graph = new Map();
    for (const premise of question.premises) {
      const pair = subjects(premise);
      if (pair.length < 2) continue;
      const opposite = /opposite/i.test(plain(premise)) ? 1 : 0;
      graph.set(pair[0], [...(graph.get(pair[0]) || []), {
        node: pair[1],
        opposite
      }]);
      graph.set(pair[1], [...(graph.get(pair[1]) || []), {
        node: pair[0],
        opposite
      }]);
    }
    const queue = [{
      node: target[0],
      parity: 0,
      path: [target[0]]
    }];
    const seen = new Set([target[0]]);
    while (queue.length) {
      const current = queue.shift();
      if (current.node === target[1]) {
        return [`Relevant chain: ${current.path.join(" → ")}.`, `The chain contains ${current.parity ? "an odd" : "an even"} parity of oppositions, so the endpoints are ${current.parity ? "opposite" : "the same"}.`, `Therefore “${plain(question.conclusion)}” is ${question.isValid ? "TRUE" : "FALSE"}.`];
      }
      for (const edge of graph.get(current.node) || []) if (!seen.has(edge.node)) {
        seen.add(edge.node);
        queue.push({
          node: edge.node,
          parity: current.parity ^ edge.opposite,
          path: [...current.path, edge.node]
        });
      }
    }
    return this.safeFallback(question);
  }
  explainComparison(question) {
    const pair = subjects(question.conclusion);
    if (pair.length < 2 || !Object.keys(question.scalarValues || {}).length) return this.safeFallback(question);
    const a = question.scalarValues[pair[0]];
    const b = question.scalarValues[pair[1]];
    return [`The premise chain assigns relative positions ${pair[0]} = ${a} and ${pair[1]} = ${b}.`, `${a} is ${a > b ? "greater/later than" : "less/earlier than"} ${b}.`, `Therefore “${plain(question.conclusion)}” is ${question.isValid ? "TRUE" : "FALSE"}.`];
  }
  explainCoordinates(question, use3D) {
    const pair = subjects(question.conclusion);
    const coordinates = use3D ? question.coords3D : question.coords;
    if (pair.length < 2 || !coordinates.length) return this.safeFallback(question);
    const a = coordinates.find(coords => coords[0] === pair[0]);
    const b = coordinates.find(coords => coords[0] === pair[1]);
    if (!a || !b) return this.safeFallback(question);
    const delta = a.slice(1).map((value, index) => Number(value) - Number(b[index + 1]));
    return [`The solver places ${pair[0]} at (${a.slice(1).join(", ")}) and ${pair[1]} at (${b.slice(1).join(", ")}).`, `Their relative displacement is (${delta.join(", ")}).`, `That displacement makes “${plain(question.conclusion)}” ${question.isValid ? "TRUE" : "FALSE"}.`];
  }
  explainGraph(question) {
    const signature = edges => {
      const degrees = {};
      for (const [a, relation, b] of edges) {
        degrees[a] ||= [0, 0];
        degrees[b] ||= [0, 0];
        if (relation.includes("↔")) {
          degrees[a][0]++;
          degrees[a][1]++;
          degrees[b][0]++;
          degrees[b][1]++;
        } else if (relation.includes("→")) {
          degrees[a][1]++;
          degrees[b][0]++;
        } else {
          degrees[a][0]++;
          degrees[b][1]++;
        }
      }
      return Object.values(degrees).map(pair => pair.join("/ ")).sort().join(", ");
    };
    const left = signature(question.graphPremises);
    const right = signature(question.graphConclusion);
    return [`Premise graph in/out-degree signature: ${left || "not retained"}.`, `Conclusion graph in/out-degree signature: ${right || "not retained"}.`, `The complete graph-isomorphism solver finds the structures ${question.isValid ? "isomorphic" : "non-isomorphic"}.`];
  }
  explainSyllogism(question) {
    const premiseText = question.premises.map(premise => plain(premise));
    const conclusionText = plain(question.conclusion);
    const conclusionTerms = subjects(question.conclusion);
    const premiseTerms = question.premises.flatMap(premise => subjects(premise));
    const middleTerm = premiseTerms.find(term => !conclusionTerms.includes(term) && premiseTerms.filter(candidate => candidate === term).length > 1);
    const premisesSummary = premiseText.map((premise, index) => `${index + 1}. ${premise}`).join("; ");
    if (question.isValid) {
      return [`Premises: ${premisesSummary}.`, middleTerm ? `${middleTerm} is the middle category linking the two conclusion categories.` : "The quantified premises form the required link between the conclusion categories.", `Every arrangement satisfying those premises also satisfies “${conclusionText}”, so the conclusion is TRUE.`];
    }
    const countermodel = this.findSyllogismCountermodel(question);
    return [`Premises: ${premisesSummary}.`, countermodel ? `Countermodel: ${countermodel}.` : "The premises allow the categories to overlap in a way not required by the conclusion.", `In that arrangement every premise is true while “${conclusionText}” is false, so the conclusion is not forced.`];
  }
  findSyllogismCountermodel(question) {
    const parse = statement => {
      const match = plain(statement).match(/^(All|No|Some)\s+(.+?)\s+is\s+(not\s+)?(.+)$/i);
      if (!match) return undefined;
      const quantifier = match[1].toLowerCase();
      const kind = quantifier === "all" ? "all" : quantifier === "no" ? "none" : match[3] ? "someNot" : "some";
      return {
        kind,
        left: match[2].trim(),
        right: match[4].trim()
      };
    };
    const premises = question.premises.map(parse).filter(value => !!value);
    const conclusion = parse(Array.isArray(question.conclusion) ? question.conclusion.join(" ") : question.conclusion);
    if (!conclusion || premises.length !== question.premises.length) return undefined;
    const terms = [...new Set([...premises, conclusion].flatMap(statement => [statement.left, statement.right]))];
    if (terms.length > 4) return undefined;
    const domainSize = Math.max(2, Math.min(3, terms.length));
    const satisfies = (statement, model) => {
      const left = entity => entity.has(statement.left);
      const right = entity => entity.has(statement.right);
      if (statement.kind === "all") return model.every(entity => !left(entity) || right(entity));
      if (statement.kind === "none") return model.every(entity => !left(entity) || !right(entity));
      if (statement.kind === "some") return model.some(entity => left(entity) && right(entity));
      return model.some(entity => left(entity) && !right(entity));
    };
    const bits = terms.length * domainSize;
    for (let mask = 0; mask < 2 ** bits; mask++) {
      const model = Array.from({
        length: domainSize
      }, (_, entityIndex) => new Set(terms.filter((_, termIndex) => !!(mask & 1 << entityIndex * terms.length + termIndex))));
      if (premises.every(premise => satisfies(premise, model)) && !satisfies(conclusion, model)) {
        return model.map((entity, index) => `object ${index + 1} belongs to ${entity.size ? [...entity].join(" and ") : "none of the named categories"}`).join("; ");
      }
    }
    return undefined;
  }
  safeFallback(question) {
    return [`The offline solver evaluated all ${question.premises.length} retained premises.`, `Its computed answer for “${plain(question.conclusion)}” is ${question.isValid ? "TRUE" : "FALSE"}.`];
  }
  static {
    this.ɵfac = function ExplanationService_Factory(t) {
      return new (t || ExplanationService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: ExplanationService,
      factory: ExplanationService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 6002:
/*!************************************************************!*\
  !*** ./src/app/syllogimous/services/game-timer.service.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "GameTimerService": () => (/* binding */ GameTimerService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);

class GameTimerService {
  constructor() {
    this.remainingSeconds = 0;
    this.running = false;
  }
  start(seconds) {
    if (this.running) this.stop();
    const duration = seconds == null ? this.remainingSeconds : seconds;
    if (duration <= 0) return Promise.resolve(false);
    this.remainingSeconds = duration;
    this.running = true;
    return new Promise(resolve => {
      this.finishRun = resolve;
      this.interval = setInterval(() => {
        this.remainingSeconds--;
        if (this.remainingSeconds <= 0) {
          this.finish(true);
        }
      }, 1000);
    });
  }
  pause() {
    if (!this.running) return;
    this.finish(false, true);
  }
  stop() {
    this.finish(false);
  }
  finish(expired, keepRemaining = false) {
    if (this.interval) clearInterval(this.interval);
    this.interval = undefined;
    this.running = false;
    if (!keepRemaining) this.remainingSeconds = 0;
    const resolve = this.finishRun;
    this.finishRun = undefined;
    resolve?.(expired);
  }
  static {
    this.ɵfac = function GameTimerService_Factory(t) {
      return new (t || GameTimerService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: GameTimerService,
      factory: GameTimerService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 4879:
/*!***********************************************************!*\
  !*** ./src/app/syllogimous/services/logic-lab.service.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LogicLabService": () => (/* binding */ LogicLabService)
/* harmony export */ });
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../constants/question.constants */ 6189);
/* harmony import */ var _models_question_models__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../models/question.models */ 2631);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);



const VARIABLES = ["P", "Q", "R", "S", "T"];
const PEOPLE = ["Ari", "Bea", "Cato", "Dina", "Enzo", "Faye"];
const PREDICATES = ["calm", "bright", "patient", "curious", "precise", "kind"];
const SETS = ["Amber", "Blue", "Cedar", "Dawn", "Elm", "Flint"];
function randomInt(max) {
  return Math.floor(Math.random() * max);
}
function choice(values) {
  return values[randomInt(values.length)];
}
function shuffled(values) {
  return [...values].sort(() => Math.random() - 0.5);
}
function coin() {
  return Math.random() < 0.5;
}
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
function assignments(names) {
  return Array.from({
    length: 2 ** names.length
  }, (_, mask) => names.reduce((result, name, index) => {
    result[name] = !!(mask & 1 << index);
    return result;
  }, {}));
}
function evaluate(formula, values) {
  if (formula.op === "var") return values[formula.name];
  if (formula.op === "not") return !evaluate(formula.value, values);
  const left = evaluate(formula.left, values);
  const right = evaluate(formula.right, values);
  if (formula.op === "and") return left && right;
  if (formula.op === "or") return left || right;
  if (formula.op === "imp") return !left || right;
  return left === right;
}
function renderFormula(formula) {
  if (formula.op === "var") return formula.name;
  if (formula.op === "not") return `NOT ${renderFormula(formula.value)}`;
  const operator = {
    and: "AND",
    or: "OR",
    imp: "IF...THEN",
    iff: "IF AND ONLY IF"
  }[formula.op];
  if (formula.op === "imp") return `(IF ${renderFormula(formula.left)}, THEN ${renderFormula(formula.right)})`;
  return `(${renderFormula(formula.left)} ${operator} ${renderFormula(formula.right)})`;
}
function randomFormula(names, depth) {
  if (depth <= 0 || Math.random() < 0.28) return {
    op: "var",
    name: choice(names)
  };
  if (Math.random() < 0.2) return {
    op: "not",
    value: randomFormula(names, depth - 1)
  };
  return {
    op: choice(["and", "or", "imp", "iff"]),
    left: randomFormula(names, depth - 1),
    right: randomFormula(names, depth - 1)
  };
}
function formulaVariables(formula, found = new Set()) {
  if (formula.op === "var") found.add(formula.name);else if (formula.op === "not") formulaVariables(formula.value, found);else {
    formulaVariables(formula.left, found);
    formulaVariables(formula.right, found);
  }
  return found;
}
function isDegenerateFormula(formula) {
  if (formula.op === "var") return false;
  if (formula.op === "not") return isDegenerateFormula(formula.value);
  return renderFormula(formula.left) === renderFormula(formula.right) || isDegenerateFormula(formula.left) || isDegenerateFormula(formula.right);
}
function meaningfulFormula(names, depth) {
  for (let attempt = 0; attempt < 120; attempt++) {
    const formula = randomFormula(names, Math.max(1, depth));
    if (formula.op !== "var" && formulaVariables(formula).size >= 2 && !isDegenerateFormula(formula)) {
      return formula;
    }
  }
  const [left, right] = shuffled(names).slice(0, 2);
  return {
    op: choice(["and", "or", "imp", "iff"]),
    left: {
      op: "var",
      name: left
    },
    right: {
      op: "var",
      name: right
    }
  };
}
function mastermindScore(secret, guess) {
  const exact = secret.filter((digit, index) => digit === guess[index]).length;
  const secretCounts = [0, 1, 2, 3].map(digit => secret.filter(value => value === digit).length);
  const guessCounts = [0, 1, 2, 3].map(digit => guess.filter(value => value === digit).length);
  const shared = secretCounts.reduce((sum, count, digit) => sum + Math.min(count, guessCounts[digit]), 0);
  return {
    exact,
    misplaced: shared - exact
  };
}
class LogicLabService {
  constructor() {
    this.complexity = 1;
    this.types = new Set([_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PropositionalLogic, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTables, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ArgumentValidity, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PredicateLogic, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ConstraintSatisfaction, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.SetLogic, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.RelationProperties, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ModalLogic, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.EpistemicLogic, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CounterfactualLogic, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.InconsistencyDetection, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CodeBreaking, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.StateMachines, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LogicalPlanning, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTellers, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Counterexamples]);
  }
  isLogicLabType(type) {
    return this.types.has(type);
  }
  create(type, difficulty, logicComplexity = 1) {
    this.complexity = clamp(logicComplexity, 1, 5);
    const creators = {
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PropositionalLogic]: () => this.createPropositional(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTables]: () => this.createTruthTable(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ArgumentValidity]: () => this.createArgumentValidity(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PredicateLogic]: () => this.createPredicate(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ConstraintSatisfaction]: () => this.createConstraintPuzzle(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.SetLogic]: () => this.createSetLogic(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.RelationProperties]: () => this.createRelationProperties(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ModalLogic]: () => this.createModal(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.EpistemicLogic]: () => this.createEpistemic(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CounterfactualLogic]: () => this.createCounterfactual(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.InconsistencyDetection]: () => this.createInconsistency(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CodeBreaking]: () => this.createCodeBreaking(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.StateMachines]: () => this.createStateMachine(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LogicalPlanning]: () => this.createPlanning(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTellers]: () => this.createTruthTellers(difficulty),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Counterexamples]: () => this.createCounterexample(difficulty)
    };
    const creator = creators[type];
    if (!creator) throw new Error(`Unsupported logic category: ${type}`);
    const question = creator();
    question.logicComplexity = this.complexity;
    question.proofData = {
      ...(question.proofData || {}),
      difficulty
    };
    return question;
  }
  createPropositional(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PropositionalLogic);
    const names = VARIABLES.slice(0, clamp(2 + Math.floor((difficulty - 2) / 2), 2, 5));
    const values = names.reduce((map, name) => ({
      ...map,
      [name]: coin()
    }), {});
    question.instructions = ["Use the stated truth values. Decide whether the conclusion is true."];
    question.premises = shuffled(names).map(name => `${name} is ${values[name] ? "TRUE" : "FALSE"}.`);
    const formula = meaningfulFormula(Object.keys(values), clamp(Math.ceil(this.complexity / 2), 1, 3));
    question.conclusion = renderFormula(formula);
    question.isValid = evaluate(formula, values);
    question.explanationSteps = [...names.map(name => `${name} = ${values[name]}.`), `Substituting those values into ${renderFormula(formula)} evaluates to ${question.isValid}.`];
    return question;
  }
  createTruthTable(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTables);
    const names = VARIABLES.slice(0, clamp(2 + Math.floor((difficulty - 2) / 2), 2, 4));
    const formula = meaningfulFormula(names, clamp(Math.ceil(this.complexity / 2), 1, 3));
    const results = assignments(names).map(values => evaluate(formula, values));
    const actual = results.every(Boolean) ? "a tautology" : results.every(value => !value) ? "a contradiction" : "contingent";
    const claim = coin() ? actual : choice(["a tautology", "a contradiction", "contingent"].filter(value => value !== actual));
    question.instructions = ["Classify the formula across every possible truth assignment."];
    question.premises = [`Formula: ${renderFormula(formula)}`, `Variables: ${names.join(", ")}`];
    question.conclusion = `The formula is ${claim}.`;
    question.isValid = claim === actual;
    const trueRows = results.filter(Boolean).length;
    question.explanationSteps = [`The solver enumerated all ${results.length} truth assignments.`, `${trueRows} rows are true and ${results.length - trueRows} rows are false, so the formula is ${actual}.`, `The stated classification is therefore ${question.isValid ? "correct" : "incorrect"}.`];
    return question;
  }
  createArgumentValidity(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ArgumentValidity);
    const names = VARIABLES.slice(0, clamp(2 + Math.floor(difficulty / 3), 2, 4));
    const depth = clamp(Math.ceil(this.complexity / 2), 1, 3);
    let premises = [];
    let conclusion;
    let valid = false;
    for (let attempt = 0; attempt < 120; attempt++) {
      premises = [];
      const renderedPremises = new Set();
      while (premises.length < clamp(difficulty, 2, 5)) {
        const candidate = randomFormula(names, depth);
        const rendered = renderFormula(candidate);
        if (!isDegenerateFormula(candidate) && !renderedPremises.has(rendered)) {
          premises.push(candidate);
          renderedPremises.add(rendered);
        }
      }
      for (let conclusionAttempt = 0; conclusionAttempt < 80; conclusionAttempt++) {
        const candidate = randomFormula(names, depth);
        if (!isDegenerateFormula(candidate) && !renderedPremises.has(renderFormula(candidate))) {
          conclusion = candidate;
          break;
        }
      }
      conclusion ||= meaningfulFormula(names, depth);
      if (renderedPremises.has(renderFormula(conclusion))) continue;
      const usedVariables = new Set();
      [...premises, conclusion].forEach(formula => formulaVariables(formula, usedVariables));
      if (usedVariables.size < 2) continue;
      const models = assignments(names).filter(values => premises.every(formula => evaluate(formula, values)));
      if (!models.length) continue;
      valid = models.every(values => evaluate(conclusion, values));
      if (coin() === valid || attempt > 90) break;
    }
    question.instructions = ["An argument is valid only when every model satisfying all premises also satisfies the conclusion."];
    question.premises = premises.map(formula => renderFormula(formula));
    question.conclusion = `The conclusion ${renderFormula(conclusion)} follows necessarily.`;
    question.isValid = valid;
    const premiseModels = assignments(names).filter(values => premises.every(formula => evaluate(formula, values)));
    const counterexample = premiseModels.find(values => !evaluate(conclusion, values));
    question.explanationSteps = [`${premiseModels.length} truth assignments satisfy every premise.`, counterexample ? `Counterexample: ${names.map(name => `${name}=${counterexample[name]}`).join(", ")} makes the premises true and the conclusion false.` : "The conclusion is true in every assignment that satisfies the premises.", `The argument is therefore ${valid ? "valid" : "invalid"}.`];
    return question;
  }
  createPredicate(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.PredicateLogic);
    const people = shuffled(PEOPLE).slice(0, clamp(2 + Math.floor(difficulty / 3), 2, 4));
    const predicates = shuffled(PREDICATES).slice(0, clamp(3 + Math.floor(difficulty / 3), 3, 5));
    const rules = [];
    for (let i = 0; i < predicates.length - 1; i++) rules.push([predicates[i], predicates[i + 1]]);
    const facts = new Map(people.map((person, index) => [person, new Set([predicates[index % Math.min(2, predicates.length)]])]));
    let changed = true;
    while (changed) {
      changed = false;
      for (const set of facts.values()) for (const [from, to] of rules) if (set.has(from) && !set.has(to)) {
        set.add(to);
        changed = true;
      }
    }
    const person = choice(people);
    const actual = choice(predicates);
    const claimed = coin() ? actual : choice(predicates);
    question.instructions = ["Apply universal rules to the named individuals. Do not assume their converses."];
    question.premises = [...people.map((name, index) => `${name} is ${predicates[index % Math.min(2, predicates.length)]}.`), ...rules.map(([from, to]) => `Every ${from} individual is ${to}.`)];
    question.conclusion = `${person} must be ${claimed}.`;
    question.isValid = facts.get(person).has(claimed);
    question.explanationSteps = [`${person}'s retained predicate set after applying the universal rules is: ${[...facts.get(person)].join(", ")}.`, `${claimed} is ${facts.get(person).has(claimed) ? "present" : "absent"}; converse rules were not assumed.`, `The conclusion is therefore ${question.isValid}.`];
    return question;
  }
  createConstraintPuzzle(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ConstraintSatisfaction);
    const count = clamp(3 + Math.floor((difficulty - 2) / 2), 3, 6);
    const items = PEOPLE.slice(0, count);
    const solution = shuffled(items);
    const clues = [];
    for (let i = 0; i < solution.length - 1 && clues.length < difficulty; i++) clues.push(`${solution[i]} is before ${solution[i + 1]}.`);
    if (difficulty >= 4) clues.push(`${solution[0]} is not last.`);
    const permutations = this.permutations(items).filter(order => clues.every(clue => this.orderSatisfies(order, clue)));
    const a = choice(items);
    const b = choice(items.filter(item => item !== a));
    const follows = permutations.length > 0 && permutations.every(order => order.indexOf(a) < order.indexOf(b));
    const claimBefore = coin() ? follows : !follows;
    question.instructions = ["Find every ordering allowed by the clues; the conclusion must hold in all of them."];
    question.premises = clues;
    question.conclusion = claimBefore ? `${a} must be before ${b}.` : `${a} cannot be before ${b}.`;
    question.isValid = claimBefore ? follows : permutations.every(order => order.indexOf(a) > order.indexOf(b));
    question.explanationSteps = [`Exactly ${permutations.length} ordering${permutations.length === 1 ? "" : "s"} satisfy every clue.`, `Allowed examples: ${permutations.slice(0, 3).map(order => order.join(" → ")).join("; ")}.`, `Testing the conclusion across all allowed orders gives ${question.isValid}.`];
    return question;
  }
  permutations(items) {
    if (items.length <= 1) return [items];
    return items.flatMap((item, index) => this.permutations([...items.slice(0, index), ...items.slice(index + 1)]).map(rest => [item, ...rest]));
  }
  orderSatisfies(order, clue) {
    const before = clue.match(/^(\w+) is before (\w+)\.$/);
    if (before) return order.indexOf(before[1]) < order.indexOf(before[2]);
    const notLast = clue.match(/^(\w+) is not last\.$/);
    return !notLast || order[order.length - 1] !== notLast[1];
  }
  createSetLogic(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.SetLogic);
    const names = shuffled(SETS).slice(0, clamp(3 + Math.floor(difficulty / 3), 3, 6));
    const allEdges = [];
    for (let i = 0; i < names.length - 1; i++) allEdges.push([names[i], names[i + 1]]);
    const edges = allEdges.slice(0, clamp(difficulty, 2, allEdges.length));
    const reachable = (from, to) => {
      const seen = new Set([from]);
      const queue = [from];
      while (queue.length) {
        const current = queue.shift();
        for (const [edgeFrom, edgeTo] of edges) if (edgeFrom === current && !seen.has(edgeTo)) {
          if (edgeTo === to) return true;
          seen.add(edgeTo);
          queue.push(edgeTo);
        }
      }
      return from === to;
    };
    const a = choice(names);
    const b = choice(names.filter(name => name !== a));
    question.instructions = ["A subset relation is transitive; never reverse an inclusion."];
    question.premises = edges.map(([from, to]) => `Set ${from} is a subset of set ${to}.`);
    question.conclusion = `Set ${a} is necessarily a subset of set ${b}.`;
    question.isValid = reachable(a, b);
    question.explanationSteps = [`The directed subset chain is ${edges.map(([from, to]) => `${from} ⊆ ${to}`).join(", ")}.`, `${b} is ${reachable(a, b) ? "reachable" : "not reachable"} from ${a} by following subset arrows.`, `The subset conclusion is therefore ${question.isValid}.`];
    return question;
  }
  createRelationProperties(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.RelationProperties);
    const nodes = shuffled(PEOPLE).slice(0, clamp(3 + Math.floor(difficulty / 3), 3, 5));
    const transitive = coin();
    const edges = [];
    for (let i = 0; i < nodes.length - 1; i++) edges.push([nodes[i], nodes[i + 1]]);
    const a = nodes[0];
    const b = nodes[nodes.length - 1];
    question.instructions = ["Use only the relation property explicitly stated."];
    question.premises = [`Relation R is ${transitive ? "transitive" : "symmetric"}.`, ...edges.slice(0, clamp(difficulty - 1, 1, edges.length)).map(([from, to]) => `${from} R ${to}.`)];
    if (transitive) {
      question.conclusion = `${a} R ${b}.`;
      question.isValid = edges.length === nodes.length - 1 && question.premises.length - 1 === edges.length;
    } else {
      const [from, to] = choice(edges.slice(0, Math.max(1, question.premises.length - 1)));
      question.conclusion = `${to} R ${from}.`;
      question.isValid = true;
    }
    question.explanationSteps = [`The stated property is ${transitive ? "transitivity" : "symmetry"}.`, transitive ? "A transitive chain licenses a relation from its first node to its last node." : "Symmetry licenses reversing an explicitly stated edge.", `Applying only that property makes the conclusion ${question.isValid}.`];
    return question;
  }
  createModal(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ModalLogic);
    const worlds = clamp(2 + Math.floor(difficulty / 2), 2, 5);
    const values = Array.from({
      length: worlds
    }, () => coin());
    const mode = coin() ? "necessary" : "possible";
    const claimValue = coin();
    question.instructions = ["Necessary means true in every accessible world; possible means true in at least one."];
    question.premises = values.map((value, index) => `In accessible world W${index + 1}, P is ${value ? "true" : "false"}.`);
    question.conclusion = `It is ${mode} that P is ${claimValue ? "true" : "false"}.`;
    question.isValid = mode === "necessary" ? values.every(value => value === claimValue) : values.some(value => value === claimValue);
    question.explanationSteps = [`Accessible-world values for P are: ${values.map((value, index) => `W${index + 1}=${value}`).join(", ")}.`, mode === "necessary" ? "Necessity requires the claim in every accessible world." : "Possibility requires the claim in at least one accessible world.", `The modal conclusion is therefore ${question.isValid}.`];
    return question;
  }
  createEpistemic(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.EpistemicLogic);
    const max = clamp(4 + difficulty, 6, 12);
    const actual = 1 + randomInt(max);
    const observation = choice(["parity", "half", "mod3"]);
    const observed = value => observation === "parity" ? value % 2 : observation === "half" ? value <= max / 2 : value % 3;
    const candidates = Array.from({
      length: max
    }, (_, index) => index + 1).filter(value => observed(value) === observed(actual));
    const property = choice(["even", "greater than half", "divisible by 3"]);
    const hasProperty = value => property === "even" ? value % 2 === 0 : property === "greater than half" ? value > max / 2 : value % 3 === 0;
    question.instructions = ["Knowledge requires the claim to hold in every number compatible with the observation."];
    question.premises = [`The secret number is from 1 to ${max}.`, `The agent learns its ${observation === "mod3" ? "remainder modulo 3" : observation}.`, `For the secret, that observation equals ${observed(actual)}.`];
    question.conclusion = `The agent knows that the number is ${property}.`;
    question.isValid = candidates.every(hasProperty);
    question.explanationSteps = [`The observation leaves these possible numbers: ${candidates.join(", ")}.`, `The property “${property}” is ${candidates.every(hasProperty) ? "true in every" : "not true in every"} remaining possibility.`, `The knowledge claim is therefore ${question.isValid}.`];
    return question;
  }
  createCounterfactual(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CounterfactualLogic);
    const x = coin();
    const yRule = coin() ? "copy" : "invert";
    const y = yRule === "copy" ? x : !x;
    const zUsesAnd = this.complexity >= 3;
    const background = coin();
    const z = zUsesAnd ? y && background : !y;
    const intervention = !x;
    const cfY = yRule === "copy" ? intervention : !intervention;
    const cfZ = zUsesAnd ? cfY && background : !cfY;
    const target = coin() ? "Y" : "Z";
    const claim = coin();
    question.instructions = ["For a counterfactual, replace the intervened variable and recompute its descendants; keep background facts fixed."];
    question.premises = [`Actually, X is ${x}.`, `Y ${yRule === "copy" ? "equals X" : "equals NOT X"}.`, zUsesAnd ? `Z equals Y AND B; background B is ${background}.` : "Z equals NOT Y."];
    question.conclusion = `If X had been ${intervention}, ${target} would be ${claim}.`;
    question.isValid = (target === "Y" ? cfY : cfZ) === claim;
    question.explanationSteps = [`Intervene by replacing X with ${intervention}; do not treat this as a mere observation.`, `Recomputing descendants gives Y=${cfY} and Z=${cfZ}, while background B stays ${background}.`, `The stated ${target} value is therefore ${question.isValid}.`];
    return question;
  }
  createInconsistency(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.InconsistencyDetection);
    const names = VARIABLES.slice(0, clamp(2 + Math.floor(difficulty / 3), 2, 4));
    const formulas = Array.from({
      length: clamp(difficulty, 2, 7)
    }, () => randomFormula(names, clamp(Math.ceil(difficulty / 3), 1, 3)));
    if (coin()) {
      const variable = {
        op: "var",
        name: choice(names)
      };
      formulas[0] = variable;
      formulas[1] = {
        op: "not",
        value: variable
      };
    }
    const consistent = assignments(names).some(values => formulas.every(formula => evaluate(formula, values)));
    const claimConsistent = coin();
    question.instructions = ["A set is consistent when at least one truth assignment satisfies every constraint."];
    question.premises = formulas.map(renderFormula);
    question.conclusion = `These constraints are ${claimConsistent ? "consistent" : "inconsistent"}.`;
    question.isValid = claimConsistent === consistent;
    const satisfyingModels = assignments(names).filter(values => formulas.every(formula => evaluate(formula, values)));
    question.explanationSteps = [`The solver tested all ${2 ** names.length} assignments against every constraint.`, satisfyingModels.length ? `${satisfyingModels.length} assignment(s) satisfy them all; for example ${names.map(name => `${name}=${satisfyingModels[0][name]}`).join(", ")}.` : "No assignment satisfies all constraints simultaneously.", `The consistency claim is therefore ${question.isValid}.`];
    return question;
  }
  createCodeBreaking(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CodeBreaking);
    const length = this.complexity >= 4 ? 4 : 3;
    const codes = Array.from({
      length: 4 ** length
    }, (_, mask) => Array.from({
      length
    }, (__, index) => Math.floor(mask / 4 ** index) % 4));
    const secret = choice(codes);
    const clues = shuffled(codes.filter(code => code.join("") !== secret.join(""))).slice(0, clamp(difficulty, 2, 6)).map(guess => ({
      guess,
      ...mastermindScore(secret, guess)
    }));
    const candidates = codes.filter(code => clues.every(clue => {
      const score = mastermindScore(code, clue.guess);
      return score.exact === clue.exact && score.misplaced === clue.misplaced;
    }));
    const nonCandidates = codes.filter(code => !candidates.some(candidateCode => candidateCode.join("") === code.join("")));
    const candidate = coin() || !nonCandidates.length ? choice(candidates) : choice(nonCandidates);
    const compatible = candidates.some(code => code.join("") === candidate.join(""));
    question.instructions = ["Digits range from 0 to 3 and may repeat. Exact = correct digit and position; misplaced = correct digit, wrong position."];
    question.premises = clues.map(clue => `${clue.guess.join("")} gives ${clue.exact} exact and ${clue.misplaced} misplaced.`);
    question.conclusion = `${candidate.join("")} is compatible with every clue.`;
    question.isValid = compatible;
    question.explanationSteps = [`${candidates.length} code candidate(s) reproduce every exact/misplaced score.`, `Compatible candidates include: ${candidates.slice(0, 8).map(code => code.join("")).join(", ")}.`, `${candidate.join("")} is therefore ${compatible ? "compatible" : "incompatible"}.`];
    return question;
  }
  createTruthTellers(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.TruthTellers);
    const people = PEOPLE.slice(0, clamp(2 + Math.floor(difficulty / 2), 3, 5));
    for (let attempt = 0; attempt < 100; attempt++) {
      const secret = people.reduce((map, person) => ({
        ...map,
        [person]: coin()
      }), {});
      const truthfulCount = people.filter(person => secret[person]).length;
      if (truthfulCount === 0 || truthfulCount === people.length) continue;
      const statements = people.map(speaker => {
        const target = choice(people.filter(person => person !== speaker));
        const claim = secret[speaker] ? secret[target] : !secret[target];
        return {
          speaker,
          target,
          claim
        };
      });
      const models = assignments(people).filter(model => people.filter(person => model[person]).length === truthfulCount && statements.every(statement => model[statement.speaker] === (model[statement.target] === statement.claim)));
      const determined = people.filter(person => models.length && models.every(model => model[person] === models[0][person]));
      if (!determined.length) continue;
      const target = choice(determined);
      const claimedTruthful = coin();
      question.instructions = ["Truth-tellers always make true statements; liars always make false statements. Test every assignment satisfying the exact-count rule."];
      question.premises = [`Exactly ${truthfulCount} of these ${people.length} people tell the truth.`, ...statements.map(statement => `${statement.speaker}: “${statement.target} is ${statement.claim ? "truthful" : "lying"}.”`)];
      question.conclusion = `${target} is ${claimedTruthful ? "truthful" : "lying"}.`;
      question.isValid = models.every(model => model[target] === claimedTruthful);
      question.explanationSteps = [`Testing all ${2 ** people.length} assignments leaves ${models.length} consistent model(s).`, `Those models are: ${models.slice(0, 8).map(model => people.map(person => `${person[0]}=${model[person] ? "T" : "L"}`).join(" ")).join("; ")}.`, `${target} has the same status in every remaining model, so the conclusion is ${question.isValid}.`];
      return question;
    }
    return this.createTruthTellers(difficulty);
  }
  createCounterexample(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Counterexamples);
    const names = VARIABLES.slice(0, clamp(2 + Math.floor(difficulty / 3), 2, 4));
    const depth = clamp(Math.ceil(this.complexity / 2), 1, 3);
    const premises = Array.from({
      length: clamp(difficulty, 2, 5)
    }, () => randomFormula(names, depth));
    const argumentConclusion = randomFormula(names, depth);
    const allAssignments = assignments(names);
    const counterexamples = allAssignments.filter(model => premises.every(formula => evaluate(formula, model)) && !evaluate(argumentConclusion, model));
    const nonCounterexamples = allAssignments.filter(model => !counterexamples.includes(model));
    const candidate = counterexamples.length && coin() ? choice(counterexamples) : choice(nonCounterexamples);
    const premisesHold = premises.every(formula => evaluate(formula, candidate));
    const conclusionFails = !evaluate(argumentConclusion, candidate);
    question.instructions = ["A counterexample must make every argument premise true and its conclusion false."];
    question.premises = [...premises.map((formula, index) => `Argument premise ${index + 1}: ${renderFormula(formula)}`), `Argument conclusion: ${renderFormula(argumentConclusion)}`, `Candidate model: ${names.map(name => `${name}=${candidate[name]}`).join(", ")}`];
    question.conclusion = "The candidate model is a valid counterexample.";
    question.isValid = premisesHold && conclusionFails;
    question.explanationSteps = [`Under the candidate assignment, all argument premises are ${premisesHold ? "true" : "not all true"}.`, `The argument conclusion is ${conclusionFails ? "false" : "true"}.`, `The candidate ${question.isValid ? "does" : "does not"} satisfy the definition of a counterexample.`];
    return question;
  }
  createStateMachine(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.StateMachines);
    const states = ["A", "B", "C", "D"].slice(0, this.complexity >= 4 ? 4 : 3);
    const inputs = ["0", "1"];
    const transitions = new Map();
    for (const state of states) for (const input of inputs) transitions.set(state + input, choice(states));
    const sequence = Array.from({
      length: clamp(difficulty, 2, 9)
    }, () => choice(inputs));
    let current = states[0];
    for (const input of sequence) current = transitions.get(current + input);
    const claimed = coin() ? current : choice(states);
    question.instructions = ["Start in A and apply the inputs from left to right."];
    question.premises = [...states.flatMap(state => inputs.map(input => `From ${state}, input ${input} goes to ${transitions.get(state + input)}.`)), `Input sequence: ${sequence.join(" → ")}`];
    question.conclusion = `The final state is ${claimed}.`;
    question.isValid = claimed === current;
    let traceState = states[0];
    const trace = sequence.map(input => {
      const next = transitions.get(traceState + input);
      const step = `${traceState} --${input}→ ${next}`;
      traceState = next;
      return step;
    });
    question.explanationSteps = [...trace, `The machine finishes in ${current}, so the stated final state is ${question.isValid}.`];
    return question;
  }
  createPlanning(difficulty) {
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LogicalPlanning);
    const size = clamp(2 + this.complexity, 3, 5);
    const start = randomInt(2 ** size);
    const goal = randomInt(2 ** size);
    const actions = Array.from({
      length: size
    }, (_, bit) => ({
      bit,
      requires: bit === 0 ? -1 : bit - 1
    }));
    const limit = clamp(difficulty, 2, 7);
    const queue = [{
      state: start,
      steps: 0
    }];
    const seen = new Set([start]);
    let reachable = start === goal;
    while (queue.length && !reachable) {
      const node = queue.shift();
      if (node.steps >= limit) continue;
      for (const action of actions) {
        if (action.requires >= 0 && !(node.state & 1 << action.requires)) continue;
        const next = node.state ^ 1 << action.bit;
        if (next === goal) {
          reachable = true;
          break;
        }
        if (!seen.has(next)) {
          seen.add(next);
          queue.push({
            state: next,
            steps: node.steps + 1
          });
        }
      }
    }
    const bits = value => Array.from({
      length: size
    }, (_, bit) => value & 1 << bit ? "1" : "0").join("");
    question.instructions = ["An action flips its bit. Actions after the first require the previous bit to be ON. Determine reachability within the limit."];
    question.premises = [`Start: ${bits(start)}`, `Goal: ${bits(goal)}`, `Maximum actions: ${limit}`, ...actions.map(action => action.requires < 0 ? `Flip bit ${action.bit + 1} at any time.` : `Flip bit ${action.bit + 1} only while bit ${action.requires + 1} is ON.`)];
    question.conclusion = `The goal is reachable in at most ${limit} actions.`;
    question.isValid = reachable;
    question.explanationSteps = [`The search explored ${seen.size} distinct legal states up to depth ${limit}.`, reachable ? "At least one legal action sequence reaches the goal within the limit." : "No legal action sequence reaches the goal within the limit.", `The reachability conclusion is therefore ${question.isValid}.`];
    return question;
  }
  static {
    this.ɵfac = function LogicLabService_Factory(t) {
      return new (t || LogicLabService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: LogicLabService,
      factory: LogicLabService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 2740:
/*!**************************************************************************!*\
  !*** ./src/app/syllogimous/services/progress-and-performance.service.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DEFAULT_DAILY_GOAL": () => (/* binding */ DEFAULT_DAILY_GOAL),
/* harmony export */   "DEFAULT_PREMISES_DOWN_THRESHOLD": () => (/* binding */ DEFAULT_PREMISES_DOWN_THRESHOLD),
/* harmony export */   "DEFAULT_PREMISES_UP_THRESHOLD": () => (/* binding */ DEFAULT_PREMISES_UP_THRESHOLD),
/* harmony export */   "DEFAULT_TRAINING_UNIT_LENGTH": () => (/* binding */ DEFAULT_TRAINING_UNIT_LENGTH),
/* harmony export */   "DEFAULT_WEEKLY_GOAL": () => (/* binding */ DEFAULT_WEEKLY_GOAL),
/* harmony export */   "ProgressAndPerformanceService": () => (/* binding */ ProgressAndPerformanceService)
/* harmony export */ });
/* harmony import */ var _constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../constants/local-storage.constants */ 6376);
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../constants/question.constants */ 6189);
/* harmony import */ var _constants_settings_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../constants/settings.constants */ 8266);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4650);




const DEFAULT_DAILY_GOAL = 30;
const DEFAULT_WEEKLY_GOAL = 120;
const DEFAULT_TRAINING_UNIT_LENGTH = 12;
const DEFAULT_PREMISES_UP_THRESHOLD = 1;
const DEFAULT_PREMISES_DOWN_THRESHOLD = 0.5;
class ProgressAndPerformanceService {
  get DAILY_GOAL() {
    const dailyLS = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_DAILY_GOAL);
    return Number(dailyLS || DEFAULT_DAILY_GOAL) * 60 * 1000;
  }
  get WEEKLY_GOAL() {
    const weeklyLS = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_WEEKLY_GOAL);
    return Number(weeklyLS || DEFAULT_WEEKLY_GOAL) * 60 * 1000;
  }
  getToday() {
    return new Date().toISOString().split("T")[0];
  }
  getDailyProgress() {
    const lsDailyProgress = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_DAILY_PROGRESS);
    if (!lsDailyProgress) {
      return {};
    }
    return JSON.parse(lsDailyProgress);
  }
  setDailyProgress(isoDate, ms) {
    const dailyProgress = this.getDailyProgress();
    dailyProgress[isoDate] = dailyProgress[isoDate] || 0;
    dailyProgress[isoDate] += ms;
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_DAILY_PROGRESS, JSON.stringify(dailyProgress));
  }
  calcDailyProgress(isoDate) {
    return Math.max(0, Math.min(100, Math.floor(100 * (this.getDailyProgress()[isoDate] || 0) / this.DAILY_GOAL)));
  }
  getWeekStartDate(isoDate) {
    const date = new Date(isoDate);
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(date.setDate(diff)).toISOString().split('T')[0];
  }
  calcWeeklyProgress(isoDate) {
    const weekStartDate = this.getWeekStartDate(isoDate);
    const dailyProgress = this.getDailyProgress();
    let weeklyTotal = 0;
    // Sum up all days in the week
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStartDate);
      date.setDate(date.getDate() + i);
      const currentDate = date.toISOString().split('T')[0];
      weeklyTotal += dailyProgress[currentDate] || 0;
    }
    return Math.max(0, Math.min(100, Math.floor(100 * weeklyTotal / this.WEEKLY_GOAL)));
  }
  getTimePlayed(isoDate) {
    return this.getDailyProgress()[isoDate] || 0;
  }
  getTimePlayedThisWeek(isoDate) {
    const weekStartDate = this.getWeekStartDate(isoDate);
    const dailyProgress = this.getDailyProgress();
    let weeklyTotal = 0;
    // Sum up all days in the week
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStartDate);
      date.setDate(date.getDate() + i);
      const currentDate = date.toISOString().split('T')[0];
      weeklyTotal += dailyProgress[currentDate] || 0;
    }
    return weeklyTotal;
  }
  getTrainingUnitSettings() {
    const trainingUnitLengthLS = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_TRAINING_UNIT_LENGTH);
    const trainingUnitLength = Number(trainingUnitLengthLS) || DEFAULT_TRAINING_UNIT_LENGTH;
    const premisesDownThresholdLS = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_PREMISES_DOWN_THRESHOLD);
    const premisesDownThreshold = premisesDownThresholdLS === null ? DEFAULT_PREMISES_DOWN_THRESHOLD : Math.max(0, Math.min(0.9, Number(premisesDownThresholdLS)));
    const premisesUpThresholdLS = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_PREMISES_UP_THRESHOLD);
    const premisesUpThreshold = Number(premisesUpThresholdLS) || DEFAULT_PREMISES_UP_THRESHOLD;
    return {
      trainingUnitLength,
      premisesUpThreshold,
      premisesDownThreshold
    };
  }
  getTrainingUnit(type) {
    const ls = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_TRAINING_UNIT + type);
    if (!ls) {
      return {
        premises: _constants_settings_constants__WEBPACK_IMPORTED_MODULE_2__.QUESTION_TYPE_SETTING_PARAMS[type].minNumOfPremises,
        right: 0,
        timeout: 0,
        wrong: 0
      };
    }
    return JSON.parse(ls);
  }
  getAllTrainingUnits() {
    const typeTrainingUnitMap = {};
    for (const type of Object.values(_constants_question_constants__WEBPACK_IMPORTED_MODULE_1__.EnumQuestionType)) {
      typeTrainingUnitMap[type] = this.getTrainingUnit(type);
    }
    return typeTrainingUnitMap;
  }
  updateTrainingUnit(type, opts) {
    const trainingUnit = this.getTrainingUnit(type);
    const {
      minNumOfPremises,
      maxNumOfPremises
    } = _constants_settings_constants__WEBPACK_IMPORTED_MODULE_2__.QUESTION_TYPE_SETTING_PARAMS[type];
    trainingUnit.premises += opts.premises || 0;
    trainingUnit.premises = Math.max(minNumOfPremises, Math.min(maxNumOfPremises, trainingUnit.premises));
    trainingUnit.right += opts.right || 0;
    trainingUnit.timeout += opts.timeout || 0;
    trainingUnit.wrong += opts.wrong || 0;
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_TRAINING_UNIT + type, JSON.stringify(trainingUnit));
  }
  restartTrainingUnit(type) {
    const trainingUnit = this.getTrainingUnit(type);
    trainingUnit.right = 0;
    trainingUnit.timeout = 0;
    trainingUnit.wrong = 0;
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_TRAINING_UNIT + type, JSON.stringify(trainingUnit));
  }
  calcTrainingUnitPercentages(type) {
    const trainingUnitLengthLS = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_TRAINING_UNIT_LENGTH);
    const trainingUnitLength = Number(trainingUnitLengthLS) || DEFAULT_TRAINING_UNIT_LENGTH;
    const {
      right,
      timeout,
      wrong
    } = this.getTrainingUnit(type);
    const percentageRight = Math.max(0, Math.min(1, right / trainingUnitLength)) * 100;
    const percentageTimeout = Math.max(0, Math.min(1, timeout / trainingUnitLength)) * 100;
    const percentageWrong = Math.max(0, Math.min(1, wrong / trainingUnitLength)) * 100;
    return {
      right,
      timeout,
      wrong,
      percentageRight,
      percentageTimeout,
      percentageWrong
    };
  }
  static {
    this.ɵfac = function ProgressAndPerformanceService_Factory(t) {
      return new (t || ProgressAndPerformanceService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
      token: ProgressAndPerformanceService,
      factory: ProgressAndPerformanceService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 1506:
/*!**************************************************************!*\
  !*** ./src/app/syllogimous/services/stats-export.service.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StatsExportService": () => (/* binding */ StatsExportService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _syllogimous_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./syllogimous.service */ 3943);


class StatsExportService {
  constructor(sylSrv) {
    this.sylSrv = sylSrv;
  }
  formatDateTime(timestamp) {
    return new Date(timestamp).toLocaleDateString("sv") + " " + new Date(timestamp).toLocaleTimeString("sv");
  }
  getTimerSetting(timerTypeOnAnswer) {
    switch (timerTypeOnAnswer) {
      case "0":
        return "No Timer";
      case "1":
        return "Custom Timer";
      case "2":
        return "Adaptive Timer";
      default:
        return "Unknown";
    }
  }
  exportStats() {
    const questions = [...this.sylSrv.questions].sort((a, b) => a.createdAt - b.createdAt);
    // Create CSV header
    let csvContent = ["ID", "Timestamp", "Mode", "Type", "Number of Premises", "Time Taken (seconds)", "Correct Answer", "User Answer", "Result", "Timer Setting", "User Score", "Has Negation", "Has Meta Relations", "Negation Count", "Meta Relations Count"].join(",") + "\n";
    let lastArcadeScore = 0;
    // Add data rows
    questions.forEach((q, index) => {
      const timeTaken = (q.answeredAt - q.createdAt) / 1000;
      if (!q.playgroundMode) {
        lastArcadeScore = q.userScore;
      }
      const row = [index + 1, this.formatDateTime(q.createdAt), q.playgroundMode ? 'Playground' : 'Arcade', q.type, q.premises.length, timeTaken.toFixed(1), q.isValid, q.userAnswer === undefined ? '- - -' : q.userAnswer, q.userAnswer === undefined ? 'Timeout' : q.userAnswer === q.isValid ? 'Correct' : 'Incorrect', this.getTimerSetting(q.timerTypeOnAnswer), q.playgroundMode ? lastArcadeScore : q.userScore, q.negations > 0 ? 'Yes' : 'No', q.metaRelations > 0 ? 'Yes' : 'No', q.negations || 0, q.metaRelations || 0];
      csvContent += row.join(',') + '\n';
    });
    // Convert to blob and download
    const blob = new Blob([csvContent], {
      type: 'text/csv'
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `syllogimous_history_${new Date().toLocaleDateString("sv")}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  static {
    this.ɵfac = function StatsExportService_Factory(t) {
      return new (t || StatsExportService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_syllogimous_service__WEBPACK_IMPORTED_MODULE_0__.SyllogimousService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: StatsExportService,
      factory: StatsExportService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 1750:
/*!*******************************************************!*\
  !*** ./src/app/syllogimous/services/stats.service.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StatsService": () => (/* binding */ StatsService)
/* harmony export */ });
/* harmony import */ var src_app_utils_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/utils/json */ 4037);
/* harmony import */ var _models_stats_models__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../models/stats.models */ 5006);
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../constants/question.constants */ 6189);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _syllogimous_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./syllogimous.service */ 3943);





class StatsService {
  constructor(sylSrv) {
    this.sylSrv = sylSrv;
    this.calcStats = timerType => {
      const questions = this.sylSrv.questions.filter(q => q.playgroundMode === !!this.sylSrv.playgroundSettings);
      const types = Object.values(_constants_question_constants__WEBPACK_IMPORTED_MODULE_2__.EnumQuestionType).filter(qt => Object.values(_constants_question_constants__WEBPACK_IMPORTED_MODULE_2__.EnumQuestionType).includes(qt));
      const typeBasedStats = new _models_stats_models__WEBPACK_IMPORTED_MODULE_1__.TypeBasedStats();
      for (let type of types) {
        const tbs = typeBasedStats[type];
        const questionsByType = questions.filter(q => q.type === type && (timerType == null || q.timerTypeOnAnswer === timerType));
        tbs.type = type;
        tbs.completed = questionsByType.length;
        tbs.accuracy = questionsByType.filter(q => q.userAnswer === q.isValid).length / (questionsByType.length || 1);
        for (const q of questionsByType) {
          const ps = q.premises.length < 6 ? String(q.premises.length) : "6+";
          const dt = q.answeredAt - q.createdAt;
          tbs.stats[ps].sum += dt;
          tbs.stats[ps].count++;
          if (q.userAnswer == undefined) {
            tbs.stats[ps].timeout++;
          } else if (q.userAnswer === q.isValid) {
            tbs.stats[ps].correct++;
          } else {
            tbs.stats[ps].incorrect++;
          }
          if (q.userAnswer !== undefined) {
            if (tbs.stats[ps].fastest === 0 || dt < tbs.stats[ps].fastest) {
              tbs.stats[ps].fastest = dt;
            }
            if (tbs.stats[ps].slowest === 0 || dt > tbs.stats[ps].slowest) {
              tbs.stats[ps].slowest = dt;
            }
          }
          // Calculate last 10 questions stats
          if (tbs.stats[ps].last10Count < 10) {
            tbs.stats[ps].last10Sum += dt;
            tbs.stats[ps].last10Count++;
            if (q.userAnswer == undefined) {
              tbs.stats[ps].last10Timeout++;
            } else if (q.userAnswer === q.isValid) {
              tbs.stats[ps].last10Correct++;
            } else {
              tbs.stats[ps].last10Incorrect++;
            }
            if (q.userAnswer !== undefined) {
              if (tbs.stats[ps].last10Fastest === 0 || dt < tbs.stats[ps].last10Fastest) {
                tbs.stats[ps].last10Fastest = dt;
              }
              if (tbs.stats[ps].last10Slowest === 0 || dt > tbs.stats[ps].last10Slowest) {
                tbs.stats[ps].last10Slowest = dt;
              }
            }
          }
        }
        ;
      }
      console.log("Stats", {
        types,
        typeBasedStats
      });
      return {
        types,
        questions,
        typeBasedStats: (0,src_app_utils_json__WEBPACK_IMPORTED_MODULE_0__.jsonCopy)(typeBasedStats)
      };
    };
  }
  static {
    this.ɵfac = function StatsService_Factory(t) {
      return new (t || StatsService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_syllogimous_service__WEBPACK_IMPORTED_MODULE_3__.SyllogimousService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
      token: StatsService,
      factory: StatsService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 3943:
/*!*************************************************************!*\
  !*** ./src/app/syllogimous/services/syllogimous.service.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SyllogimousService": () => (/* binding */ SyllogimousService)
/* harmony export */ });
/* harmony import */ var C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 5861);
/* harmony import */ var _models_question_models__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../models/question.models */ 2631);
/* harmony import */ var _utils_question_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/question.utils */ 8251);
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../constants/question.constants */ 6189);
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../constants/syllogimous.constants */ 9182);
/* harmony import */ var _constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../constants/local-storage.constants */ 6376);
/* harmony import */ var _components_modal_level_change_modal_level_change_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../components/modal-level-change/modal-level-change.component */ 8487);
/* harmony import */ var _models_settings_models__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../models/settings.models */ 5003);
/* harmony import */ var src_app_utils_uuid__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/utils/uuid */ 3488);
/* harmony import */ var _constants_settings_constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../constants/settings.constants */ 8266);
/* harmony import */ var _utils_logger__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../utils/logger */ 3476);
/* harmony import */ var _constants_training_constants__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../constants/training.constants */ 6825);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 5765);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _progress_and_performance_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./progress-and-performance.service */ 2740);
/* harmony import */ var _game_timer_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./game-timer.service */ 6002);
/* harmony import */ var _training_service__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./training.service */ 3614);
/* harmony import */ var _logic_lab_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./logic-lab.service */ 4879);
/* harmony import */ var _explanation_service__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./explanation.service */ 5347);





















class SyllogimousService {
  get score() {
    return this._score;
  }
  set score(value) {
    this._score = value;
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_SCORE, JSON.stringify(value));
  }
  get tier() {
    for (const tier of [...Object.values(_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumTiers)].reverse()) {
      const range = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.TIER_SCORE_RANGES[tier];
      if (this.score >= range.minScore && this.score <= range.maxScore) {
        return tier;
      }
    }
    return _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumTiers.Adept;
  }
  get settings() {
    if (this.playgroundSettings) return this.playgroundSettings;
    const session = this.trainingService.getActiveSession();
    return session ? this.getSettingsForCategory(session.category) : this.getSettingsFromTier(this.tier);
  }
  get questions() {
    let questions = [];
    const history = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_HISTORY);
    if (history) {
      questions = JSON.parse(history);
    }
    return questions;
  }
  constructor(modalService, router, progressAndPerformanceService, gameTimerService, trainingService, logicLabService, explanationService) {
    this.modalService = modalService;
    this.router = router;
    this.progressAndPerformanceService = progressAndPerformanceService;
    this.gameTimerService = gameTimerService;
    this.trainingService = trainingService;
    this.logicLabService = logicLabService;
    this.explanationService = explanationService;
    this._score = 0;
    this.history = [];
    this.reviewMode = false;
    this.logger = new _utils_logger__WEBPACK_IMPORTED_MODULE_10__.Logger("info", true);
    this.loadScore();
    window.syllogimous = this;
    // Create a first dummy question to avoid null pointer etc...
    const firstDummyQuestion = this.createSyllogism(2);
    firstDummyQuestion.conclusion = "!";
    this.question = firstDummyQuestion;
  }
  loadScore() {
    const lsScore = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_SCORE);
    if (lsScore) {
      this.score = JSON.parse(lsScore);
    }
  }
  pushIntoHistory(question) {
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_HISTORY, JSON.stringify([question, ...this.questions]));
  }
  getReviewQueue() {
    if (this.reviewQueueCache) {
      return this.reviewQueueCache;
    }
    const serialized = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_REVIEW_QUEUE);
    if (serialized !== null) {
      try {
        const queue = JSON.parse(serialized);
        this.reviewQueueCache = Array.isArray(queue) ? queue : [];
        return this.reviewQueueCache;
      } catch {
        localStorage.removeItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_REVIEW_QUEUE);
      }
    }
    // Migrate existing wrong answers the first time this feature is used.
    const queue = this.questions.filter(q => q.userAnswer !== q.isValid && !q.reviewMode).map((q, index) => ({
      ...q,
      reviewId: q.reviewId || "legacy-" + q.createdAt + "-" + index,
      reviewMode: false,
      reviewStage: q.reviewStage || 0,
      reviewDueAt: q.reviewDueAt || Date.now()
    }));
    this.saveReviewQueue(queue);
    return queue;
  }
  getDueReviewQueue() {
    const now = Date.now();
    return this.getReviewQueue().filter(question => !question.reviewDueAt || question.reviewDueAt <= now).sort((a, b) => (a.reviewDueAt || 0) - (b.reviewDueAt || 0));
  }
  getReviewQueueCount() {
    return this.getDueReviewQueue().length;
  }
  getScheduledReviewCount() {
    return Math.max(0, this.getReviewQueue().length - this.getDueReviewQueue().length);
  }
  getReviewStats() {
    const defaults = {
      attempts: 0,
      correct: 0,
      incorrect: 0,
      timeouts: 0,
      mastered: 0
    };
    try {
      return {
        ...defaults,
        ...JSON.parse(localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_REVIEW_STATS) || "{}")
      };
    } catch {
      return defaults;
    }
  }
  saveReviewQueue(queue) {
    this.reviewQueueCache = queue;
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_REVIEW_QUEUE, JSON.stringify(queue));
  }
  addReviewMistake(question) {
    question.reviewId = question.reviewId || (0,src_app_utils_uuid__WEBPACK_IMPORTED_MODULE_8__.guid)();
    question.reviewStage = 0;
    question.reviewDueAt = Date.now();
    const queue = this.getReviewQueue();
    if (!queue.some(q => q.reviewId === question.reviewId)) {
      queue.unshift({
        ...question,
        reviewMode: false
      });
      this.saveReviewQueue(queue);
    }
  }
  createReviewVariant(source) {
    const serialized = JSON.stringify(source);
    const subjectNames = [...serialized.matchAll(/<span class=\\?"subject\\?">(.*?)<\\?\/span>/g)].map(match => match[1].replaceAll('\\"', '"')).filter((name, index, all) => all.indexOf(name) === index);
    // Original relational modes keep exactly the same proof structure while
    // every visible subject is renamed. This tests transfer, not memorization.
    if (subjectNames.length >= 2) {
      const replacements = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRandomSymbols)(this.settings, subjectNames.length);
      let renamed = serialized;
      subjectNames.forEach((name, index) => {
        renamed = renamed.split(name).join(`__REVIEW_SUBJECT_${index}__`);
      });
      replacements.forEach((name, index) => {
        renamed = renamed.split(`__REVIEW_SUBJECT_${index}__`).join(name);
      });
      const variant = JSON.parse(renamed);
      variant.createdAt = Date.now();
      variant.answeredAt = variant.createdAt;
      variant.reviewVariantOf = source.reviewId;
      variant.userAnswer = undefined;
      return variant;
    }
    // Formal-logic modules regenerate at the same memory load and complexity;
    // their independent solver produces a fresh problem and proof.
    try {
      const params = _constants_settings_constants__WEBPACK_IMPORTED_MODULE_9__.QUESTION_TYPE_SETTING_PARAMS[source.type];
      const storedDifficulty = Number(source.proofData?.difficulty);
      const difficulty = Math.max(params.minNumOfPremises, Math.min(params.maxNumOfPremises, storedDifficulty || source.premises.length));
      const variant = this.getCreateFn(source.type, difficulty)();
      variant.reviewVariantOf = source.reviewId;
      return variant;
    } catch {
      return {
        ...source
      };
    }
  }
  completeReviewAttempt(question, value) {
    const queue = this.getReviewQueue();
    const index = queue.findIndex(q => q.reviewId === question.reviewId);
    const isCorrect = value !== undefined && value === question.isValid;
    const stats = this.getReviewStats();
    if (index >= 0) {
      const [storedQuestion] = queue.splice(index, 1);
      if (isCorrect) {
        const nextStage = (storedQuestion.reviewStage || 0) + 1;
        if (nextStage <= 4) {
          const day = 24 * 60 * 60 * 1000;
          const delays = [0, 0, day, 3 * day, 7 * day];
          const next = nextStage === 1 ? this.createReviewVariant(storedQuestion) : {
            ...storedQuestion
          };
          next.reviewId = storedQuestion.reviewId;
          next.reviewStage = nextStage;
          next.reviewDueAt = Date.now() + delays[nextStage];
          next.reviewMode = false;
          next.userAnswer = undefined;
          next.explanationSteps = [];
          queue.push(next);
        } else {
          stats.mastered += 1;
        }
      } else {
        storedQuestion.reviewDueAt = Date.now();
        queue.unshift(storedQuestion);
      }
      this.saveReviewQueue(queue);
    }
    stats.attempts += 1;
    if (isCorrect) stats.correct += 1;else if (value === undefined) stats.timeouts += 1;else stats.incorrect += 1;
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_REVIEW_STATS, JSON.stringify(stats));
  }
  playReviewMode() {
    const queue = this.getDueReviewQueue();
    if (!queue.length) {
      this.exitReviewMode();
      this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Start]);
      return;
    }
    this.playgroundSettings = undefined;
    this.reviewMode = true;
    const question = JSON.parse(JSON.stringify(queue[0]));
    question.reviewMode = true;
    question.playgroundMode = false;
    question.userAnswer = undefined;
    question.createdAt = Date.now();
    question.answeredAt = question.createdAt;
    this.question = question;
    this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Game]);
  }
  exitReviewMode() {
    this.reviewMode = false;
    if (this.question) {
      this.question.reviewMode = false;
    }
  }
  /** Given an EnumTiers value construct a Settings instance */
  getSettingsFromTier(tier) {
    const tierIdx = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.ORDERED_TIERS.findIndex(_tier => _tier === tier);
    const settings = new _models_settings_models__WEBPACK_IMPORTED_MODULE_7__.Settings();
    settings.setEnable("negation", false);
    settings.setEnable("meta", false);
    for (let i = 0; i < _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.TIERS_MATRIX[tierIdx].length; i++) {
      const questionType = _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.ORDERED_QUESTION_TYPES[i];
      const isActive = !!_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.TIERS_MATRIX[tierIdx][i];
      const numOfPremises = this.progressAndPerformanceService.getTrainingUnit(questionType).premises;
      settings.setQuestionSettings(questionType, isActive, numOfPremises);
    }
    if (tierIdx > 5) {
      settings.setEnable("negation", true);
    }
    if (tierIdx > 6) {
      settings.setEnable("meta", true);
    }
    return this.applyTrainingPreferences(settings);
  }
  applyTrainingPreferences(settings) {
    const preferences = this.trainingService.getPreferences();
    settings.stimuli = {
      ...preferences.stimuli
    };
    settings.connectionBranching = preferences.connectionBranching;
    settings.backtracking180 = preferences.backtracking180;
    settings.visualNoise = preferences.visualNoise;
    settings.setEnable("negation", preferences.negation);
    settings.setEnable("meta", preferences.metaRelations);
    return settings;
  }
  getSettingsForCategory(category) {
    const settings = new _models_settings_models__WEBPACK_IMPORTED_MODULE_7__.Settings();
    const selectedTypes = this.trainingService.getQuestionTypes(category);
    for (const type of Object.values(_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType)) {
      const premises = this.progressAndPerformanceService.getTrainingUnit(type).premises;
      settings.setQuestionSettings(type, selectedTypes.includes(type), premises);
    }
    const needsCompositeSupport = selectedTypes.some(type => type === _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Analogy || type === _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Binary);
    if (needsCompositeSupport) {
      settings.setQuestionSettings(_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Distinction, true, this.progressAndPerformanceService.getTrainingUnit(_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Distinction).premises);
      settings.setQuestionSettings(_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.ComparisonNumerical, true, this.progressAndPerformanceService.getTrainingUnit(_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.ComparisonNumerical).premises);
    }
    return this.applyTrainingPreferences(settings);
  }
  get activeTrainingSession() {
    return this.trainingService.getActiveSession();
  }
  get activeTrainingCategory() {
    return (0,_constants_training_constants__WEBPACK_IMPORTED_MODULE_11__.getTrainingCategory)(this.activeTrainingSession?.category);
  }
  /** Given question type and number of premises, returns a question creator function */
  getCreateFn(questionType, numOfPremises) {
    if (this.logicLabService.isLogicLabType(questionType)) {
      return () => this.logicLabService.create(questionType, numOfPremises, this.trainingService.getPreferences().logicComplexity);
    }
    const creators = {
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Distinction]: () => this.createDistinction(numOfPremises),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.ComparisonNumerical]: () => this.createComparison(numOfPremises, _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.ComparisonNumerical),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.ComparisonChronological]: () => this.createComparison(numOfPremises, _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.ComparisonChronological),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Syllogism]: () => this.createSyllogism(numOfPremises),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.LinearArrangement]: () => this.createArrangement(numOfPremises, _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.LinearArrangement),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.CircularArrangement]: () => this.createArrangement(numOfPremises, _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.CircularArrangement),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction]: () => this.createDirection(numOfPremises),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction3DSpatial]: () => this.createDirection3D(numOfPremises, _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction3DSpatial),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction3DTemporal]: () => this.createDirection3D(numOfPremises, _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction3DTemporal),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.GraphMatching]: () => this.createGraphMatching(numOfPremises),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Analogy]: () => this.createAnalogy(numOfPremises),
      [_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Binary]: () => this.createBinary(numOfPremises)
    };
    const creator = creators[questionType];
    if (!creator) throw new Error(`No generator registered for ${questionType}.`);
    return creator;
  }
  /** Return a random question based on the current settings */
  createRandomQuestion(numOfPremises, basic) {
    const settings = this.settings;
    this.logger.info("Settings", settings);
    this.logger.info("Training units", this.progressAndPerformanceService.getAllTrainingUnits());
    const typeSettingTuples = Object.entries(settings.question);
    const activeSession = this.trainingService.getActiveSession();
    if (activeSession && basic === undefined) {
      const categoryTypes = this.trainingService.getQuestionTypes(activeSession.category);
      const candidates = categoryTypes.filter(type => {
        const questionSettings = settings.question[type];
        const premises = questionSettings.clampNumOfPremises(numOfPremises || questionSettings.getNumOfPremises());
        return questionSettings.enabled && (0,_models_settings_models__WEBPACK_IMPORTED_MODULE_7__.canGenerateQuestion)(type, premises, settings);
      });
      if (!candidates.length) {
        throw new Error("No question types are available for this training category.");
      }
      const preferences = this.trainingService.getPreferences();
      const type = preferences.adaptiveMix && candidates.length > 1 ? this.trainingService.pickAdaptiveType(candidates) : (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(candidates, 1).picked[0];
      const questionSettings = settings.question[type];
      const premises = questionSettings.clampNumOfPremises(numOfPremises || questionSettings.getNumOfPremises());
      return this.getCreateFn(type, premises)();
    }
    const getQuestionGroup = qg => typeSettingTuples.filter(([qt, qs]) => qs.group == qg);
    const groupsOfQuestions = [getQuestionGroup(undefined), getQuestionGroup(_constants_settings_constants__WEBPACK_IMPORTED_MODULE_9__.EnumQuestionGroup.Comparison), getQuestionGroup(_constants_settings_constants__WEBPACK_IMPORTED_MODULE_9__.EnumQuestionGroup.Direction), getQuestionGroup(_constants_settings_constants__WEBPACK_IMPORTED_MODULE_9__.EnumQuestionGroup.Arrangement)];
    const choices = [];
    // Pick one question from each group so that the distribution is uniform
    // The "isUndefinedGroup" predicate is used to push all ungrouped question into choices
    for (const grouped of groupsOfQuestions) {
      const isUndefinedGroup = grouped === groupsOfQuestions[0];
      const groupChoices = isUndefinedGroup ? choices : [];
      for (const [qt, qs] of grouped) {
        const shouldIncludeQuestion = (basic == undefined ? true : qs.basic === basic) && !(basic !== undefined && this.logicLabService.isLogicLabType(qt));
        if (qs.enabled && shouldIncludeQuestion) {
          groupChoices.push(this.getCreateFn(qt, qs.clampNumOfPremises(numOfPremises || qs.getNumOfPremises())));
        }
      }
      if (!isUndefinedGroup && groupChoices.length) {
        choices.push((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(groupChoices, 1).picked[0]);
      }
    }
    if (!choices.length) {
      this.logger.warn("NO CHOICES AVAILABLE!");
    }
    const randomQuestion = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(choices, 1).picked[0]();
    this.logger.info("Random question", randomQuestion);
    return randomQuestion;
  }
  skipIntro(dontShowAnymore) {
    if (dontShowAnymore) {
      localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_DONT_SHOW + _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Intro, "1");
    }
    this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Start]);
  }
  play() {
    if (this.trainingService.isSessionExpired()) {
      this.trainingService.clearSession();
      this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Start]);
      return;
    }
    if (this.playgroundSettings) {
      this.exitReviewMode();
    }
    if (this.reviewMode && !this.playgroundSettings) {
      this.playReviewMode();
      return;
    }
    this.question = this.createRandomQuestion();
    this.question.trainingCategory = this.trainingService.getActiveSession()?.category;
    if (this.playgroundSettings) {
      this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Game]);
    } else {
      if (!this.logicLabService.isLogicLabType(this.question.type) && !localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_DONT_SHOW + this.question.type)) {
        this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Tutorial, this.question.type]);
      } else {
        this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Game]);
      }
    }
  }
  playArcadeMode() {
    this.playgroundSettings = undefined;
    this.exitReviewMode();
    this.trainingService.clearSession();
    this.play();
  }
  playCategory(category, durationMinutes) {
    this.playgroundSettings = undefined;
    this.exitReviewMode();
    const preferences = this.trainingService.getPreferences();
    this.trainingService.startSession(category, durationMinutes);
    // New users start with the recommended fixed timer. Once a player
    // explicitly chooses Off (or another timer mode), keep that choice.
    if (localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_TIMER) === null) {
      localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_TIMER, "3");
    }
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_FIXED_TIMER_SECONDS, String(preferences.questionTimerSeconds));
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_GAME_MODE, preferences.focusReading ? "1" : "0");
    this.play();
  }
  skipTutorial(dontShowAnymore) {
    if (dontShowAnymore) {
      localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_DONT_SHOW + this.question.type, "1");
    }
    this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Game]);
  }
  checkQuestion(value) {
    var _this = this;
    return (0,C_Users_Utilizador_Desktop_yyy_Syllogimous_v4_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.question.userAnswer = value;
      _this.question.answeredAt = Date.now();
      _this.question.timerTypeOnAnswer = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_5__.LS_TIMER) || "0";
      _this.question.reviewMode = _this.reviewMode;
      _this.question.playgroundMode = !_this.reviewMode && _this.settings === _this.playgroundSettings;
      const type = _this.question.type;
      const isQuestionValid = _this.question.userAnswer === _this.question.isValid;
      _this.explanationService.attach(_this.question);
      // Review attempts train mastery without changing arcade score, tiers, premise
      // adaptation, or ordinary answer statistics.
      if (_this.reviewMode) {
        _this.completeReviewAttempt(_this.question, value);
        _this.progressAndPerformanceService.setDailyProgress(_this.progressAndPerformanceService.getToday(), _this.question.answeredAt - _this.question.createdAt);
        _this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Feedback]);
        return;
      }
      if (_this.trainingService.getActiveSession() && !_this.question.playgroundMode) {
        _this.trainingService.recordAnswer(type, value, _this.question.isValid);
      }
      // Playground doesn't progress tiers
      if (!_this.question.playgroundMode) {
        if (value == null) {
          _this.progressAndPerformanceService.updateTrainingUnit(type, {
            timeout: 1
          });
        } else if (isQuestionValid) {
          _this.progressAndPerformanceService.updateTrainingUnit(type, {
            right: 1
          });
        } else {
          _this.progressAndPerformanceService.updateTrainingUnit(type, {
            wrong: 1
          });
        }
        const {
          right,
          timeout,
          wrong
        } = _this.progressAndPerformanceService.calcTrainingUnitPercentages(type);
        const {
          trainingUnitLength,
          premisesUpThreshold,
          premisesDownThreshold
        } = _this.progressAndPerformanceService.getTrainingUnitSettings();
        if (right + timeout + wrong >= trainingUnitLength) {
          _this.progressAndPerformanceService.restartTrainingUnit(_this.question.type);
          const {
            premises
          } = _this.progressAndPerformanceService.getTrainingUnit(type);
          const {
            minNumOfPremises,
            maxNumOfPremises
          } = _constants_settings_constants__WEBPACK_IMPORTED_MODULE_9__.QUESTION_TYPE_SETTING_PARAMS[type];
          if ((timeout + wrong) / trainingUnitLength >= premisesDownThreshold) {
            if (premises > minNumOfPremises) {
              _this.gameTimerService.stop();
              const modalRef = _this.modalService.open(_components_modal_level_change_modal_level_change_component__WEBPACK_IMPORTED_MODULE_6__.ModalLevelChangeComponent, {
                centered: true
              });
              modalRef.componentInstance.title = "Number of Premises Decreased";
              modalRef.componentInstance.content = `Your last <b>${trainingUnitLength}</b> answers for<br><b class="modal-level-type">${type}</b><br>have yielded this results:<div class="d-flex flex-row justify-content-center my-3"><span class="p-2"><b>${right}</b> right</span><span class="p-2 border-start border-end"><b>${timeout}</b> timeout</span><span class="p-2"><b>${wrong}</b> wrong</span></div>The number of premises for<br><b class="modal-level-type">${type}</b><br>has <b>decreased</b> to ${premises - 1}.`;
              yield modalRef.result;
            }
            _this.progressAndPerformanceService.updateTrainingUnit(type, {
              premises: -1
            });
          } else if (right / trainingUnitLength >= premisesUpThreshold) {
            if (premises < maxNumOfPremises) {
              _this.gameTimerService.stop();
              const modalRef = _this.modalService.open(_components_modal_level_change_modal_level_change_component__WEBPACK_IMPORTED_MODULE_6__.ModalLevelChangeComponent, {
                centered: true
              });
              modalRef.componentInstance.title = "Number of Premises Increased";
              modalRef.componentInstance.content = `Your last <b>${trainingUnitLength}</b> answers for<br><b class="modal-level-type">${type}</b><br>have yielded this results:<div class="d-flex flex-row justify-content-center my-3"><span class="p-2"><b>${right}</b> right</span><span class="p-2 border-start border-end"><b>${timeout}</b> timeout</span><span class="p-2"><b>${wrong}</b> wrong</span></div>The number of premises for<br><b class="modal-level-type">${type}</b><br>has <b>increased</b> to ${premises + 1}.`;
              yield modalRef.result;
            }
            _this.progressAndPerformanceService.updateTrainingUnit(type, {
              premises: 1
            });
          }
        }
        // Adjust tier based on score
        const currTier = _this.tier;
        let ds = 0;
        if (isQuestionValid) {
          _this.score += _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.TIER_SCORE_ADJUSTMENTS[_this.tier].increment;
          ds += 1;
        } else {
          _this.score = Math.max(0, _this.score - _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.TIER_SCORE_ADJUSTMENTS[_this.tier].decrement);
          if (_this.score > 0) {
            ds -= 1;
          }
        }
        _this.question.userScore = _this.score;
        const nextTier = _this.tier;
        // Level up/down
        if (currTier !== nextTier) {
          _this.gameTimerService.stop();
          const modalRef = _this.modalService.open(_components_modal_level_change_modal_level_change_component__WEBPACK_IMPORTED_MODULE_6__.ModalLevelChangeComponent, {
            centered: true
          });
          if (ds > 0) {
            modalRef.componentInstance.title = "Level Up";
            modalRef.componentInstance.content = "Your hard work is paying off.<br>Keep going to unlock more question types and points!";
          } else if (ds < 0) {
            modalRef.componentInstance.title = "Level Down";
            modalRef.componentInstance.content = "Take this as a learning step.<br>Refocus your efforts and you’ll be back on top in no time!";
          }
        }
      }
      if (!_this.question.playgroundMode && !isQuestionValid) {
        _this.addReviewMistake(_this.question);
      }
      _this.pushIntoHistory(_this.question);
      _this.progressAndPerformanceService.setDailyProgress(_this.progressAndPerformanceService.getToday(), _this.question.answeredAt - _this.question.createdAt);
      _this.router.navigate([_constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_4__.EnumScreens.Feedback]);
    })();
  }
  createSyllogism(numOfPremises) {
    this.logger.info("createSyllogism");
    const type = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Syllogism;
    const settings = this.settings;
    if (!(0,_models_settings_models__WEBPACK_IMPORTED_MODULE_7__.canGenerateQuestion)(type, numOfPremises, settings)) {
      throw new Error("Cannot generate.");
    }
    const length = numOfPremises + 1;
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(type);
    question.isValid = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
    do {
      question.rule = question.isValid ? (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRandomRuleValid)() : (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRandomRuleInvalid)();
      question.proofData = {
        rule: question.rule
      };
      question.bucket = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRandomSymbols)(settings, length);
      question.premises = [];
      [question.premises[0], question.premises[1], question.conclusion] = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getSyllogism)(settings, question.bucket[0], question.bucket[1], question.bucket[2], question.rule);
    } while ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.isPremiseLikeConclusion)(question.premises, question.conclusion));
    for (let i = 3; i < length; i++) {
      const rnd = Math.floor(Math.random() * (i - 1));
      const flip = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
      const [p, m] = flip ? [question.bucket[i], question.bucket[rnd]] : [question.bucket[rnd], question.bucket[i]];
      question.premises.push((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getSyllogism)(settings, "#####", p, m, (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRandomRuleInvalid)())[0]);
    }
    (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.shuffle)(question.premises);
    return question;
  }
  createDistinction(numOfPremises) {
    this.logger.info("createDistinction");
    const type = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Distinction;
    const settings = this.settings;
    if (!(0,_models_settings_models__WEBPACK_IMPORTED_MODULE_7__.canGenerateQuestion)(type, numOfPremises, settings)) {
      throw new Error("Cannot generate.");
    }
    const length = numOfPremises + 1;
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(type);
    do {
      const nodes = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRandomSymbols)(settings, length).map(symbol => [symbol]);
      const first = nodes.shift();
      const connected = [first];
      const bucketBySubject = {
        [first[0]]: 0
      };
      question.buckets = [[first], []];
      question.premises = [];
      let current = first;
      for (const child of nodes) {
        const parent = settings.connectionBranching ? (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(connected, 1).picked[0] : connected[connected.length - 1];
        const isSameAs = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
        const relation = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRelation)(settings, type, isSameAs);
        question.premises.push(`<span class="subject">${parent}</span> is ${relation} <span class="subject">${child}</span>`);
        const parentBucket = bucketBySubject[parent[0]];
        const childBucket = isSameAs ? parentBucket : (parentBucket + 1) % 2;
        bucketBySubject[child[0]] = childBucket;
        question.buckets[childBucket].push(child);
        connected.push(child);
        current = child;
      }
      if (!question.buckets[0].length || !question.buckets[1].length) {
        return this.createDistinction(numOfPremises);
      }
      (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.createMetaRelationships)(settings, question, length);
      const isSameAs = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
      const relation = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRelation)(settings, type, isSameAs);
      question.conclusion = `<span class="subject">${first}</span> is ${relation} <span class="subject">${current}</span>`;
      question.isValid = isSameAs ? question.buckets[0].includes(current) : question.buckets[1].includes(current);
    } while ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.isPremiseLikeConclusion)(question.premises, question.conclusion));
    (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.shuffle)(question.premises);
    return question;
  }
  createComparison(numOfPremises, type) {
    this.logger.info("createComparison:", type);
    const settings = this.settings;
    if (!(0,_models_settings_models__WEBPACK_IMPORTED_MODULE_7__.canGenerateQuestion)(type, numOfPremises, settings)) {
      throw new Error("Cannot generate.");
    }
    const length = numOfPremises + 1;
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(type);
    do {
      question.bucket = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRandomSymbols)(settings, length);
      question.premises = [];
      question.scalarValues = {
        [question.bucket[0]]: 0
      };
      const connected = [question.bucket[0]];
      for (let i = 1; i < question.bucket.length; i++) {
        const child = question.bucket[i];
        const parent = settings.connectionBranching ? (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(connected, 1).picked[0] : connected[connected.length - 1];
        const step = settings.backtracking180 && (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)() ? -1 : 1;
        question.scalarValues[child] = question.scalarValues[parent] + step;
        connected.push(child);
        const childIsGreater = question.scalarValues[child] > question.scalarValues[parent];
        const isMoreOrAfter = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
        const greater = childIsGreater ? child : parent;
        const lesser = childIsGreater ? parent : child;
        const [first, last] = isMoreOrAfter ? [greater, lesser] : [lesser, greater];
        const relation = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRelation)(settings, type, isMoreOrAfter);
        question.premises.push(`<span class="subject">${first}</span> is ${relation} <span class="subject">${last}</span>`);
      }
      (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.createMetaRelationships)(settings, question, length);
      let a = 0;
      let b = 0;
      let safe = 100;
      while (safe-- && (a === b || question.scalarValues[question.bucket[a]] === question.scalarValues[question.bucket[b]])) {
        a = Math.floor(Math.random() * question.bucket.length);
        b = Math.floor(Math.random() * question.bucket.length);
      }
      if (safe <= 0) return this.createComparison(numOfPremises, type);
      const isMoreOrAfter = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
      const relation = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getRelation)(settings, type, isMoreOrAfter);
      const subjectA = question.bucket[a];
      const subjectB = question.bucket[b];
      question.conclusion = `<span class="subject">${subjectA}</span> is ${relation} <span class="subject">${subjectB}</span>`;
      const aIsGreater = question.scalarValues[subjectA] > question.scalarValues[subjectB];
      question.isValid = isMoreOrAfter ? aIsGreater : !aIsGreater;
    } while ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.isPremiseLikeConclusion)(question.premises, question.conclusion));
    (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.shuffle)(question.premises);
    return question;
  }
  createArrangement(numOfPremises, type) {
    this.logger.info("createArrangement:", type);
    const settings = this.settings;
    if (!(0,_models_settings_models__WEBPACK_IMPORTED_MODULE_7__.canGenerateQuestion)(type, numOfPremises, settings)) {
      throw new Error("Cannot generate.");
    }
    const numOfEls = numOfPremises + 1;
    const isLinear = type === _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.LinearArrangement;
    const getWays = isLinear ? _utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getLinearWays : _utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getCircularWays;
    const symbols = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getSymbols)(settings);
    const words = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(symbols, numOfEls).picked;
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(type);
    question.instructions = [];
    question.instructions.push(`There are <b>${_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.NUMBER_WORDS[numOfEls] || numOfEls} subjects</b> along a <b>${isLinear ? "linear" : "circular"}</b> path.`);
    const relationshipAlreadyExistent = (a, b) => premises.find(({
      a: pA,
      b: pB
    }) => pA === a && pB === b || pA === b && pB === a);
    let premises = [];
    let subjects = [...words];
    let a = undefined;
    let safe = 1e2;
    while (safe-- && premises.length < numOfEls - 1) {
      let premise = undefined;
      let safe = 1e2;
      while (safe-- && premise == undefined) {
        // Pick A
        a = a || (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(subjects, 1).picked[0];
        this.logger.info("a", a);
        const aid = words.indexOf(a);
        // Pick B
        const b = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(subjects.filter(sub => sub !== a), 1).picked[0];
        this.logger.info("b", b);
        const bid = words.indexOf(b);
        // Pick a way between A and B and check there are no connections already established between A and B
        const [wayDescription, wayData] = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(Object.entries(getWays(aid, bid, numOfEls)), 1).picked[0];
        if (wayData.possible && !relationshipAlreadyExistent(a, b)) {
          premise = {
            a,
            b,
            relationship: {
              description: wayDescription,
              steps: wayData.steps
            },
            metaRelationships: [],
            uid: (0,src_app_utils_uuid__WEBPACK_IMPORTED_MODULE_8__.guid)()
          };
          subjects = subjects.filter(s => s !== a && s !== b);
          a = b;
        }
      }
      if (safe <= 0) {
        throw new Error("MAXIMUM ITERATION COUNT REACHED!");
      }
      premises.push(premise);
    }
    if (safe <= 0) {
      throw new Error("MAXIMUM ITERATION COUNT REACHED!");
    }
    (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.horizontalShuffleArrangement)(premises);
    (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.shuffle)(premises);
    (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.metarelateArrangement)(premises);
    let b = undefined;
    safe = 1e2;
    while (safe-- && b == undefined) {
      const subject = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(words, 1).picked[0];
      if (subject !== a && !relationshipAlreadyExistent(a, subject)) {
        b = subject;
      }
    }
    if (safe <= 0) {
      throw new Error("MAXIMUM ITERATION COUNT REACHED!");
    }
    const [aid, bid] = [words.indexOf(a), words.indexOf(b)];
    const ways = getWays(aid, bid, numOfEls, true);
    this.logger.info("a", a);
    this.logger.info("a", b);
    this.logger.info("ways", ways);
    question.isValid = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
    const conclusions = Object.entries(ways).filter(([description, data]) => data.possible === question.isValid);
    const picked = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(conclusions, 1).picked[0];
    const description = picked[0];
    const steps = picked[1].steps;
    const interpolated = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.interpolateArrangementRelationship)({
      description,
      steps
    }, settings);
    question.conclusion = `<span class="subject">${a}</span> ${interpolated} <span class="subject">${b}</span>`;
    // Next to relationship with 3 elements are useless, in that case regenerate
    if (!isLinear && numOfEls === 3 && interpolated === _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumArrangements.Next) {
      return this.createArrangement(numOfPremises, type);
    }
    question.rule = words.join(", ");
    const metaRelationshipLookupMap = {};
    question.premises = premises.map(({
      a,
      b,
      relationship,
      metaRelationships,
      uid
    }) => {
      if (settings.enabled.meta && (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)() && metaRelationships.length && !metaRelationshipLookupMap[uid]) {
        const premise = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(metaRelationships, 1).picked[0];
        metaRelationshipLookupMap[premise.uid] = true;
        return `<span class="subject">${a}</span> to <span class="subject">${b}</span> has the same relation as <span class="subject">${premise.a}</span> to <span class="subject">${premise.b}</span>`;
      }
      const {
        description,
        steps
      } = relationship;
      const interpolated = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.interpolateArrangementRelationship)({
        description,
        steps
      }, settings);
      return `<span class="subject">${a}</span> ${interpolated} <span class="subject">${b}</span>`;
    });
    return question;
  }
  createDirection(numOfPremises) {
    this.logger.info("createDirection");
    const type = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction;
    const settings = this.settings;
    if (!(0,_models_settings_models__WEBPACK_IMPORTED_MODULE_7__.canGenerateQuestion)(type, numOfPremises, settings)) {
      throw new Error("Cannot generate.");
    }
    const numOfEls = numOfPremises + 1;
    const symbols = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getSymbols)(settings);
    const words = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(symbols, numOfEls).picked;
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(type);
    const sideSize = 1 + Math.round(Math.sqrt(numOfEls));
    const cardinalOppositeMap = {
      "North": "South",
      "South": "North",
      "East": "West",
      "West": "East"
    };
    // Give random coords to each subject
    const coords = [];
    let pool = [...words];
    while (pool.length) {
      let ri;
      let rj;
      while (ri == null || rj == null || coords.find(([_, x, y]) => ri === x && rj === y)) {
        ri = Math.floor(Math.random() * sideSize);
        rj = Math.floor(Math.random() * sideSize);
      }
      const {
        picked,
        remaining
      } = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(pool, 1);
      coords.push([picked[0], ri, rj]);
      pool = remaining;
    }
    question.coords = coords;
    this.logger.info("Coords", coords);
    // Create pairs of subjects
    let copyOfCoords = [...coords];
    const pairs = [];
    const pairAlreadyEstablished = (a, b) => pairs.find(([x, y]) => x[0] === a && y[0] === b || x[0] === b && y[0] === a);
    for (let i = 0; i < numOfEls - 1; i++) {
      const {
        picked,
        remaining
      } = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(copyOfCoords, 1);
      const subject = i === 0 ? (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(remaining, 1).picked[0] : settings.connectionBranching ? (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(pairs, 1).picked[0][Math.floor(Math.random() * 2)] : pairs[pairs.length - 1][0];
      const a = picked[0][0];
      const b = subject[0];
      if (a === b || pairAlreadyEstablished(a, b)) {
        i--;
        continue;
      }
      pairs.push([picked[0], subject]);
      copyOfCoords = remaining;
    }
    const usedCoords = Object.values(pairs.reduce((a, c) => {
      a[c[0][0]] = c[0];
      a[c[1][0]] = c[1];
      return a;
    }, {}));
    // Use the one coordinate not yet used as a first endpoint for the conclusion.
    // This guarantees that every subject participates without repeated regeneration.
    const coorda = copyOfCoords[0] || (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(usedCoords, 1).picked[0];
    const conclusionTargets = usedCoords.filter(candidate => candidate[0] !== coorda[0] && !pairAlreadyEstablished(coorda[0], candidate[0]));
    if (!conclusionTargets.length) {
      return this.createDirection(numOfPremises);
    }
    const coordb = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(conclusionTargets, 1).picked[0];
    pairs.push([coorda, coordb]);
    this.logger.info("Pairs", pairs);
    // Calculate cardinals and relationship of each pair
    const premises = [];
    const getRelationship = (cardinals, tweaked = false) => {
      let relationship = "";
      if (!tweaked && cardinals.every(c => c[1] === 1)) {
        relationship = "adjacent and " + cardinals[0][0];
        if (cardinals.length === 2) {
          relationship += "-" + cardinals[1][0];
        }
      } else {
        const numStepsVertical = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.NUMBER_WORDS[cardinals[0][1]] || cardinals[0][1];
        relationship = numStepsVertical + " step" + (cardinals[0][1] > 1 ? "s" : "") + " " + cardinals[0][0];
        if (cardinals.length === 2) {
          const numStepsHorizontal = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.NUMBER_WORDS[cardinals[1][1]] || cardinals[1][1];
          relationship += " and " + numStepsHorizontal + " step" + (cardinals[1][1] > 1 ? "s" : "") + " " + cardinals[1][0];
        }
      }
      return relationship;
    };
    for (const pair of pairs) {
      const [subja, subjb] = pair;
      const [a, ax, ay] = subja;
      const [b, bx, by] = subjb;
      const cardinals = [];
      const diffy = ay - by;
      const absdiffy = Math.abs(diffy);
      const diffx = ax - bx;
      const absdiffx = Math.abs(diffx);
      if (diffy > 0) {
        cardinals.push(["North", absdiffy]);
      } else if (diffy < 0) {
        cardinals.push(["South", absdiffy]);
      }
      if (diffx > 0) {
        cardinals.push(["East", absdiffx]);
      } else if (diffx < 0) {
        cardinals.push(["West", absdiffx]);
      }
      premises.push({
        pair,
        cardinals,
        relationship: getRelationship(cardinals),
        uid: (0,src_app_utils_uuid__WEBPACK_IMPORTED_MODULE_8__.guid)()
      });
    }
    this.logger.info("Premises", premises);
    // Sanity check, this fixes a bug with analogy questions
    if (new Set(premises.map(x => x.pair[0][0])).size !== coords.length) {
      this.logger.error("Missing subject in premises");
      return this.createDirection(numOfPremises);
    }
    // Extract the last premise and say it's the conclusion
    // Flip a coin and either keep or tweak the conclusion
    let conclusion = premises.pop();
    let tweaked = false;
    const isValid = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
    if (isValid) {
      this.logger.info("Keep conclusion");
    } else {
      this.logger.info("Tweak conclusion");
      const rndIdx = Math.floor(Math.random() * conclusion.cardinals.length);
      if ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()) {
        this.logger.info("Add one to one cardinal");
        conclusion.cardinals[rndIdx][1]++;
      } else {
        this.logger.info("One cardinal flipped");
        conclusion.cardinals[rndIdx][0] = cardinalOppositeMap[conclusion.cardinals[rndIdx][0]];
      }
      tweaked = true;
    }
    // Regenerate conclusion relationship
    conclusion.relationship = getRelationship(conclusion.cardinals, tweaked);
    this.logger.info("Conclusion", conclusion);
    const negateRelationship = relationship => {
      return relationship.replaceAll(/(north|south|east|west)/gi, substr => {
        if ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()) {
          question.negations++;
          return `<span class="is-negated">${cardinalOppositeMap[substr]}</span>`;
        }
        return substr;
      });
    };
    const stringifyProposition = p => {
      const relationship = settings.enabled.negation ? negateRelationship(p.relationship) : p.relationship;
      return `<span class="subject">${p.pair[0][0]}</span> is ${relationship} of <span class="subject">${p.pair[1][0]}</span>`;
    };
    (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.shuffle)(premises);
    question.isValid = isValid;
    question.premises = premises.map(stringifyProposition);
    question.conclusion = stringifyProposition(conclusion);
    question.notes = ["Note that cardinal directions are exact and direct<br>(e.g., \"north\" is not \"north-east\" or \"north-west\")"];
    // TODO: Create meta relationship
    return question;
  }
  createDirection3D(numOfPremises, type) {
    this.logger.info("createDirection3D");
    const settings = this.settings;
    if (!(0,_models_settings_models__WEBPACK_IMPORTED_MODULE_7__.canGenerateQuestion)(type, numOfPremises, settings)) {
      throw new Error("Cannot generate.");
    }
    const numOfEls = numOfPremises + 1;
    const symbols = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getSymbols)(settings);
    const words = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(symbols, numOfEls).picked;
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(type);
    const isSpatial = type === _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction3DSpatial;
    const sideSize = 1 + Math.round(Math.cbrt(numOfEls));
    const trasversalOpposite = {
      "before": "after",
      "after": "before",
      "below": "above",
      "above": "below"
    };
    const cardinalOppositeMap = {
      "North": "South",
      "South": "North",
      "East": "West",
      "West": "East"
    };
    // Give random coords to each subject
    const coords = [];
    const alreadyHasCoords = (ri, rj, rk) => {
      return coords.find(([_, x, y, k]) => ri === x && rj === y && rk === k);
    };
    let pool = [...words];
    while (pool.length) {
      let ri;
      let rj;
      let rt;
      while (ri == null || rj == null || rt == null || alreadyHasCoords(ri, rj, rt)) {
        ri = Math.floor(Math.random() * sideSize);
        rj = Math.floor(Math.random() * sideSize);
        rt = Math.floor(Math.random() * sideSize);
      }
      const {
        picked,
        remaining
      } = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(pool, 1);
      coords.push([picked[0], ri, rj, rt]);
      pool = remaining;
    }
    this.logger.info("All coords", coords);
    // Create pairs of subjects
    let copyOfCoords = [...coords];
    const pairs = [];
    const subjectsAlreadyIncluded = (a, b) => pairs.find(([x, y]) => x[0] === a && y[0] === b || x[0] === b && y[0] === a);
    for (let i = 0; i < numOfEls - 1; i++) {
      const {
        picked,
        remaining
      } = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(copyOfCoords, 1);
      const subject = i === 0 ? (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(remaining, 1).picked[0] : settings.connectionBranching ? (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(pairs, 1).picked[0][Math.floor(Math.random() * 2)] : pairs[pairs.length - 1][0];
      const a = picked[0][0];
      const b = subject[0];
      if (a === b || subjectsAlreadyIncluded(a, b)) {
        i--;
        continue;
      }
      pairs.push([picked[0], subject]);
      copyOfCoords = remaining;
    }
    const usedCoords = Object.values(pairs.reduce((a, c) => {
      a[c[0][0]] = c[0];
      a[c[1][0]] = c[1];
      return a;
    }, {}));
    question.coords3D = usedCoords;
    this.logger.info("Used coords", usedCoords);
    // Use the one coordinate not yet used as a first endpoint for the conclusion.
    // This guarantees that every subject participates without repeated regeneration.
    const coorda = copyOfCoords[0] || (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(usedCoords, 1).picked[0];
    const conclusionTargets = usedCoords.filter(candidate => candidate[0] !== coorda[0] && !subjectsAlreadyIncluded(coorda[0], candidate[0]));
    if (!conclusionTargets.length) {
      return this.createDirection3D(numOfPremises, type);
    }
    const coordb = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(conclusionTargets, 1).picked[0];
    pairs.push([coorda, coordb]);
    this.logger.info("Pairs", pairs);
    // Calculate relationship of each pair
    const premises = [];
    const getTrasversalRelationship = tdiff => {
      const absdiff = Math.abs(tdiff);
      const s = absdiff > 1 ? "s" : "";
      const n = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.NUMBER_WORDS[absdiff] || absdiff;
      if (isSpatial) {
        if (tdiff === 0) {
          return "on the same level";
        } else if (tdiff < 0) {
          return `${n} level${s} below`;
        } else {
          return `${n} level${s} above`;
        }
      } else {
        if (tdiff === 0) {
          return "at the same time";
        } else if (tdiff < 0) {
          return `${n} hour${s} before`;
        } else {
          return `${n} hour${s} after`;
        }
      }
    };
    const SAME_CARDINAL_DIRECTION = "in the same cardinal position";
    const getCardinalRelationship = _cardinals => {
      if (_cardinals.every(c => c[1] === 0)) {
        return SAME_CARDINAL_DIRECTION;
      }
      const cardinals = _cardinals.filter(c => c[1] !== 0);
      let relationship = "";
      const numStepsVertical = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.NUMBER_WORDS[cardinals[0][1]] || cardinals[0][1];
      const s = cardinals[0][1] > 1 ? "s" : "";
      relationship = `${numStepsVertical} step${s} ${cardinals[0][0]}`;
      if (cardinals.length === 2) {
        const numStepsHorizontal = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.NUMBER_WORDS[cardinals[1][1]] || cardinals[1][1];
        const s = cardinals[1][1] > 1 ? "s" : "";
        relationship += ` and ${numStepsHorizontal} step${s} ${cardinals[1][0]}`;
      }
      return relationship;
    };
    for (const pair of pairs) {
      const [subja, subjb] = pair;
      const [a, ax, ay, at] = subja;
      const [b, bx, by, bt] = subjb;
      const trasversalDifference = at - bt;
      const cardinals = [];
      const diffy = ay - by;
      const absdiffy = Math.abs(diffy);
      const diffx = ax - bx;
      const absdiffx = Math.abs(diffx);
      if (diffy > 0) {
        cardinals.push(["North", absdiffy]);
      } else if (diffy < 0) {
        cardinals.push(["South", absdiffy]);
      } else {
        cardinals.push(["!", 0]);
      }
      if (diffx > 0) {
        cardinals.push(["East", absdiffx]);
      } else if (diffx < 0) {
        cardinals.push(["West", absdiffx]);
      } else {
        cardinals.push(["!", 0]);
      }
      const trasversalRelationship = getTrasversalRelationship(trasversalDifference);
      const cardinalRelationship = getCardinalRelationship(cardinals);
      const connector = cardinalRelationship === SAME_CARDINAL_DIRECTION ? " and " : cardinalRelationship.indexOf(" and ") > -1 ? ", " : " and ";
      const relationship = trasversalRelationship + connector + cardinalRelationship;
      premises.push({
        pair,
        trasversalDifference,
        cardinals,
        relationship,
        uid: (0,src_app_utils_uuid__WEBPACK_IMPORTED_MODULE_8__.guid)()
      });
    }
    this.logger.info("Premises", premises);
    // Extract the last premise and say it's the conclusion
    // Flip a coin and either keep or tweak the conclusion
    let conclusion = premises.pop();
    const isValid = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
    if (isValid) {
      this.logger.info("Keep conclusion");
      // Filter out collinear cardinals
      conclusion.cardinals = conclusion.cardinals.filter(c => c[0] !== "!");
    } else {
      this.logger.info("Tweak conclusion");
      if ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()) {
        this.logger.info("Invert trasversal difference");
        conclusion.trasversalDifference = conclusion.trasversalDifference * -1;
      }
      // Filter out collinear cardinals and zero cardinals
      conclusion.cardinals = conclusion.cardinals.filter(c => c[0] !== "!" && c[1] !== 0);
      if (!conclusion.cardinals.length) {
        return this.createDirection3D(numOfPremises, type);
      }
      const rndIdx = Math.floor(Math.random() * conclusion.cardinals.length);
      if ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()) {
        this.logger.info("One cardinal flipped");
        conclusion.cardinals[rndIdx][0] = cardinalOppositeMap[conclusion.cardinals[rndIdx][0]];
      } else {
        this.logger.info("Add one to one cardinal");
        conclusion.cardinals[rndIdx][1]++;
      }
    }
    // Regenerate conclusion relationship
    conclusion.trasversalDifference = conclusion.pair[0][3] - conclusion.pair[1][3];
    const trasversalRelationship = getTrasversalRelationship(conclusion.trasversalDifference);
    const cardinalRelationship = getCardinalRelationship(conclusion.cardinals);
    const connector = cardinalRelationship === SAME_CARDINAL_DIRECTION ? " and " : cardinalRelationship.indexOf(" and ") > -1 ? ", " : " and ";
    conclusion.relationship = trasversalRelationship + connector + cardinalRelationship;
    this.logger.info("Conclusion", conclusion);
    const negateRelationship = relationship => {
      return relationship.replaceAll(/(before|after|below|above)/gi, substr => {
        if ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()) {
          question.negations++;
          return `<span class="is-negated">${trasversalOpposite[substr]}</span>`;
        }
        return substr;
      }).replaceAll(/(north|south|east|west)/gi, substr => {
        if ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()) {
          question.negations++;
          return `<span class="is-negated">${cardinalOppositeMap[substr]}</span>`;
        }
        return substr;
      });
    };
    const stringifyProposition = p => {
      const relationship = settings.enabled.negation ? negateRelationship(p.relationship) : p.relationship;
      return `<span class="subject">${p.pair[0][0]}</span> is ${relationship} of <span class="subject">${p.pair[1][0]}</span>`;
    };
    (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.shuffle)(premises);
    question.isValid = isValid;
    question.premises = premises.map(stringifyProposition);
    question.conclusion = stringifyProposition(conclusion);
    question.notes = ["Note that cardinal directions are exact and direct<br>(e.g., \"north\" is not \"north-east\" or \"north-west\")"];
    // TODO: Create meta relationship
    return question;
  }
  createGraphMatching(numOfPremises) {
    this.logger.info("createGraphMatching");
    const type = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.GraphMatching;
    const settings = this.settings;
    if (!(0,_models_settings_models__WEBPACK_IMPORTED_MODULE_7__.canGenerateQuestion)(type, numOfPremises, settings)) {
      throw new Error("Cannot generate.");
    }
    const numOfEls = numOfPremises + 1;
    const symbols = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getSymbols)(settings);
    const words = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(symbols, numOfEls).picked;
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(type);
    let edgeList = [];
    const inverseMap = {
      "→": "←",
      "←": "→"
    };
    const _words = [...words];
    const isWordUsed = w => edgeList.reduce((a, c) => (a.add(c[0]), a.add(c[2]), a), new Set()).has(w);
    const notAllUsed = () => _words.some(w => !isWordUsed(w));
    const edgeAlreadyExists = (a, b) => edgeList.some(([_a, _, _b]) => _a === a && _b === b || _a === b && _b === a);
    let safe = 1e3;
    while (safe-- && notAllUsed()) {
      const [a, b] = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(_words, 2).picked;
      if (edgeAlreadyExists(a, b)) {
        continue;
      }
      const newEdge = Math.random() < 0.25 ? [a, "↔", b] : (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)() ? [a, "→", b] : [a, "←", b];
      edgeList.push(newEdge);
      if (_words.length > 2 && (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()) {
        const subject = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)() ? a : b;
        const foundIdx = _words.indexOf(subject);
        _words.splice(foundIdx, 1);
      }
    }
    if (safe <= 0) {
      throw new Error("MAXIMUM NUMBER OF ITERATIONS REACHED!");
    }
    const edgeDiscrepancyCount = edgeList.length !== numOfPremises;
    const all3ElementsAre2Way = numOfEls === 3 && edgeList.every(([a, rel, b]) => rel === "↔");
    if (edgeDiscrepancyCount || all3ElementsAre2Way) {
      return this.createGraphMatching(numOfPremises);
    }
    const newWords = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(symbols, numOfEls).picked;
    let edgeList2 = edgeList.map(([a, rel, b]) => [newWords[words.indexOf(a)], rel, newWords[words.indexOf(b)]]);
    question.isValid = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
    if (!question.isValid) {
      this.logger.info("Modifying graph in an invalid way");
      while ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.areGraphsIsomorphic)(edgeList, edgeList2)) {
        const {
          picked
        } = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(edgeList2, 1);
        const [a, rel, b] = picked[0];
        if (rel === "→" || rel === "←") {
          if (Math.random() < 0.15) {
            this.logger.info("Swap 1-way for 2-way");
            picked[0][1] = "↔";
          } else if ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()) {
            this.logger.info("Rotate 1-way direction");
            picked[0][1] = inverseMap[picked[0][1]];
          }
        } else if (Math.random() < 0.15) {
          this.logger.info("Swap 2-way for 1-way");
          picked[0][1] = {
            "true": "→",
            "false": "←"
          }[String((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)())];
        }
        if ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)() && numOfEls > 3) {
          const rndBool = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
          const bool2subject = {
            "true": 0,
            "false": 2
          };
          const subjectPosIdx = bool2subject[String(rndBool)];
          const subjectNegIdx = bool2subject[String(!rndBool)];
          const {
            picked: picked2
          } = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(edgeList2, 1);
          let picked;
          while (!picked || picked === picked2[0][subjectPosIdx] || picked === picked2[0][subjectNegIdx]) {
            picked = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(newWords, 1).picked[0];
          }
          this.logger.info("Change an edge by connecting a/b to a different subject", [picked2[0][subjectPosIdx], picked]);
          picked2[0][subjectPosIdx] = picked;
        }
      }
    }
    const horizontalShuffle = _edgeList => _edgeList.map(([a, rel, b]) => {
      this.logger.info("Before", [a, rel, b]);
      let result;
      if ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)() && (rel === "→" || rel === "←")) {
        result = [b, inverseMap[rel], a];
      } else {
        result = [a, rel, b];
      }
      this.logger.info("After", result);
      return result;
    });
    (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.shuffle)(edgeList);
    edgeList = horizontalShuffle(edgeList);
    question.graphPremises = edgeList;
    this.logger.info("EdgeList", edgeList);
    (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.shuffle)(edgeList2);
    edgeList2 = horizontalShuffle(edgeList2);
    question.graphConclusion = edgeList2;
    this.logger.info("EdgeList2", edgeList2);
    const usedEdges = new Set();
    const readable = (edges, edge, negated = false, meta = false) => {
      const getSubject = subject => `<span class="subject">${subject}</span>`;
      const readMap = {
        "→": "goes to",
        "←": "comes from",
        "↔": "is connected to"
      };
      let relationship = readMap[edge[1]];
      let isMetaRelated = false;
      if (meta) {
        const getEdgeKey = edge => [...edge].join(";");
        const edgeKey = getEdgeKey(edge);
        const pickedEdge = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(edges, 1).picked[0];
        const pickedEdgeKey = getEdgeKey(pickedEdge);
        if (!usedEdges.has(pickedEdgeKey) && edgeKey !== pickedEdgeKey && edge[1] === pickedEdge[1]) {
          usedEdges.add(edgeKey);
          usedEdges.add(pickedEdgeKey);
          if ((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)() && edge[1] !== "↔") {
            relationship = `the inverse of ${getSubject(pickedEdge[2])} to ${getSubject(pickedEdge[0])}`;
          } else {
            relationship = `${getSubject(pickedEdge[0])} is to ${getSubject(pickedEdge[2])}`;
          }
          isMetaRelated = true;
          this.logger.info("Metarelated");
          question.metaRelations++;
        }
      } else if (negated && (edge[1] === "→" || edge[1] === "←")) {
        this.logger.info("Negated");
        question.negations++;
        relationship = `<span class="is-negated">${readMap[inverseMap[edge[1]]]}</span>`;
      }
      return isMetaRelated ? `${getSubject(edge[0])} is to ${getSubject(edge[2])} as ${relationship}` : `${getSubject(edge[0])} ${relationship} ${getSubject(edge[2])}`;
    };
    question.premises = edgeList.map((edge, _, edges) => readable(edges, edge, settings.enabled.negation && (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)(), settings.enabled.meta && (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()));
    question.conclusion = edgeList2.map((edge, _, edges) => readable(edges, edge, settings.enabled.negation && (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)(), settings.enabled.meta && (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()));
    question.instructions = ["Check isomorphism between premise and conclusion graphs."];
    return question;
  }
  createAnalogy(length) {
    this.logger.info("createAnalogy");
    const topType = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Analogy;
    const settings = this.settings;
    if (!(0,_models_settings_models__WEBPACK_IMPORTED_MODULE_7__.canGenerateQuestion)(topType, length, settings)) {
      throw new Error("Cannot generate.");
    }
    const choiceIndices = [];
    if (settings.question[_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Distinction].enabled) {
      choiceIndices.push(0);
    }
    // Randomly pick one comparison question from the comparison questions enabled
    const comparisonChoices = [];
    if (settings.question[_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.ComparisonNumerical].enabled) {
      comparisonChoices.push(1);
    }
    if (settings.question[_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.ComparisonChronological].enabled) {
      comparisonChoices.push(2);
    }
    if (comparisonChoices.length) {
      choiceIndices.push((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(comparisonChoices, 1).picked[0]);
    }
    // Randomly pick one direction question from the direction questions enabled
    const directionsChoices = [];
    if (settings.question[_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction].enabled) {
      directionsChoices.push(3);
    }
    if (settings.question[_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction3DSpatial].enabled) {
      directionsChoices.push(4);
    }
    if (settings.question[_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction3DTemporal].enabled) {
      directionsChoices.push(5);
    }
    if (directionsChoices.length) {
      choiceIndices.push((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(directionsChoices, 1).picked[0]);
    }
    // Randomly pick one arrangement from enabled arrangements
    const arrangementChoices = [];
    if (settings.question[_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.LinearArrangement].enabled) {
      arrangementChoices.push(6);
    }
    if (settings.question[_constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.CircularArrangement].enabled) {
      arrangementChoices.push(7);
    }
    if (arrangementChoices.length) {
      choiceIndices.push((0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(arrangementChoices, 1).picked[0]);
    }
    const choiceIndex = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(choiceIndices, 1).picked[0];
    let question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(topType);
    let isValidSame;
    let a, b, c, d;
    let indexOfA, indexOfB, indexOfC, indexOfD;
    const flip = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
    switch (choiceIndex) {
      case 0:
        question = this.createDistinction(length);
        question.type = topType;
        question.conclusion = "";
        [a, b, c, d] = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)([...question.buckets[0], ...question.buckets[1]], 4).picked;
        question.conclusion += `<span class="subject">${a}</span> to <span class="subject">${b}</span>`;
        [indexOfA, indexOfB, indexOfC, indexOfD] = [Number(question.buckets[0].indexOf(a) !== -1), Number(question.buckets[0].indexOf(b) !== -1), Number(question.buckets[0].indexOf(c) !== -1), Number(question.buckets[0].indexOf(d) !== -1)];
        isValidSame = indexOfA === indexOfB && indexOfC === indexOfD || indexOfA !== indexOfB && indexOfC !== indexOfD;
        break;
      case 1:
      case 2:
        const type = choiceIndex === 1 ? _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.ComparisonNumerical : _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.ComparisonChronological;
        question = this.createComparison(length, type);
        question.type = topType;
        question.conclusion = "";
        [a, b, c, d] = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(question.bucket, 4).picked;
        question.conclusion += `<span class="subject">${a}</span> to <span class="subject">${b}</span>`;
        [indexOfA, indexOfB] = [question.bucket.indexOf(a), question.bucket.indexOf(b)];
        [indexOfC, indexOfD] = [question.bucket.indexOf(c), question.bucket.indexOf(d)];
        isValidSame = indexOfA > indexOfB && indexOfC > indexOfD || indexOfA < indexOfB && indexOfC < indexOfD;
        break;
      case 3:
        while (flip !== isValidSame) {
          question = this.createDirection(length);
          question.type = topType;
          question.conclusion = "";
          const [coordsa, coordsb, coordsc, coordsd] = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(question.coords, 4).picked;
          [a, b, c, d] = [coordsa[0], coordsb[0], coordsc[0], coordsd[0]];
          question.conclusion += `<span class="subject">${a}</span> to <span class="subject">${b}</span>`;
          const dxatob = coordsa[1] - coordsb[1];
          const dyatob = coordsa[2] - coordsb[2];
          const dxctod = coordsc[1] - coordsd[1];
          const dyctod = coordsc[2] - coordsd[2];
          isValidSame = dxatob === dxctod && dyatob === dyctod;
        }
        break;
      case 4:
      case 5:
        {
          const type = choiceIndex === 4 ? _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction3DSpatial : _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Direction3DTemporal;
          while (flip !== isValidSame) {
            question = this.createDirection3D(length, type);
            question.type = topType;
            question.conclusion = "";
            const [coordsa, coordsb, coordsc, coordsd] = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(question.coords3D, 4).picked;
            [a, b, c, d] = [coordsa[0], coordsb[0], coordsc[0], coordsd[0]];
            question.conclusion += `<span class="subject">${a}</span> to <span class="subject">${b}</span>`;
            const dxatob = coordsa[1] - coordsb[1];
            const dyatob = coordsa[2] - coordsb[2];
            const dtatob = coordsa[3] - coordsb[3];
            const dxctod = coordsc[1] - coordsd[1];
            const dyctod = coordsc[2] - coordsd[2];
            const dtctod = coordsc[3] - coordsd[3];
            isValidSame = dxatob === dxctod && dyatob === dyctod && dtatob === dtctod;
          }
          break;
        }
      case 6:
      case 7:
        {
          const type = choiceIndex === 6 ? _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.LinearArrangement : _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.CircularArrangement;
          const isLinear = type === _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.LinearArrangement;
          question = this.createArrangement(length, type);
          question.type = topType;
          question.conclusion = "";
          question.notes = [];
          if (isLinear) {
            question.notes.push("Proximity makes the relationship alike.");
          } else {
            question.notes.push("Proximity and diametrical opposition makes the relationship alike.");
          }
          const subjects = question.rule.split(", ");
          [a, b, c, d] = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.pickUniqueItems)(subjects, 4).picked;
          question.conclusion += `<span class="subject">${a}</span> to <span class="subject">${b}</span>`;
          const [idxA, idxB, idxC, idxD] = [subjects.indexOf(a), subjects.indexOf(b), subjects.indexOf(c), subjects.indexOf(d)];
          const getWays = isLinear ? _utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getLinearWays : _utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.getCircularWays;
          const waysA2B = getWays(idxA, idxB, length + 1, true, true);
          const waysC2D = getWays(idxC, idxD, length + 1, true, true);
          this.logger.info("Ways A2B", waysA2B);
          this.logger.info("Ways C2D", waysC2D);
          isValidSame = false;
          for (const key in waysA2B) {
            if (waysA2B[key].possible && waysC2D[key].possible && waysA2B[key].steps === waysC2D[key].steps) {
              isValidSame = true;
            }
          }
          this.logger.info('Is a valid "same" relationship?', isValidSame);
          break;
        }
    }
    if (isValidSame === undefined) {
      throw new Error("Shouldn't be here...");
    }
    const isSameRelationship = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
    question.isValid = isSameRelationship ? isValidSame : !isValidSame;
    if (settings.enabled.negation && (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)()) {
      question.negations++;
      question.conclusion += `<div class="analogy-conclusion is-negated">is ${isSameRelationship ? 'unlike' : 'alike'}</div>`;
    } else {
      question.conclusion += `<div class="analogy-conclusion">is ${isSameRelationship ? 'alike' : 'unlike'}</div>`;
    }
    question.conclusion += `<span class="subject">${c}</span> to <span class="subject">${d}</span>`;
    return question;
  }
  createBinary(numOfPremises) {
    this.logger.info("createBinary");
    const topType = _constants_question_constants__WEBPACK_IMPORTED_MODULE_3__.EnumQuestionType.Binary;
    const settings = this.settings;
    if (!(0,_models_settings_models__WEBPACK_IMPORTED_MODULE_7__.canGenerateQuestion)(topType, numOfPremises, settings)) {
      throw new Error("Cannot generate.");
    }
    const operands = [];
    const operandNames = [];
    const operandTemplates = [];
    if (settings.enabled.binary.and) {
      operands.push("a&&b");
      operandNames.push("AND");
      operandTemplates.push('$a <div class="is-connector">and</div> $b');
    }
    if (settings.enabled.binary.nand) {
      operands.push("!(a&&b)");
      operandNames.push("NAND");
      operandTemplates.push('$a <div class="is-connector">and</div> $b <div class="is-connector">are not both true</div>');
    }
    if (settings.enabled.binary.or) {
      operands.push("a||b");
      operandNames.push("OR");
      operandTemplates.push('$a <div class="is-connector">or</div> $b');
    }
    if (settings.enabled.binary.nor) {
      operands.push("!(a||b)");
      operandNames.push("NOR");
      operandTemplates.push('$a <div class="is-connector">and</div> $b <div class="is-connector">are both false</div>');
    }
    if (settings.enabled.binary.xor) {
      operands.push("!(a&&b)&&(a||b)");
      operandNames.push("XOR");
      operandTemplates.push('$a <div class="is-connector">differs from</div> $b');
    }
    if (settings.enabled.binary.xnor) {
      operands.push("!(!(a&&b)&&(a||b))");
      operandNames.push("XNOR");
      operandTemplates.push('$a <div class="is-connector">is equal to</div> $b');
    }
    const question = new _models_question_models__WEBPACK_IMPORTED_MODULE_1__.Question(topType);
    const flip = (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.coinFlip)();
    const operandIndex = Math.floor(Math.random() * operands.length);
    const operand = operands[operandIndex];
    let safe = 1e2;
    do {
      const a = this.createRandomQuestion(Math.floor(numOfPremises / 2), true);
      const b = this.createRandomQuestion(Math.ceil(numOfPremises / 2), true);
      const choices = [a, b];
      question.instructions = [(0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.fixBinaryInstructions)(a), (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.fixBinaryInstructions)(b)].filter(instr => !!instr);
      question.premises = [...choices[0].premises, ...choices[1].premises];
      (0,_utils_question_utils__WEBPACK_IMPORTED_MODULE_2__.shuffle)(question.premises);
      question.conclusion = operandTemplates[operandIndex].replace("$a", Array.isArray(choices[0].conclusion) ? choices[0].conclusion[0] : choices[0].conclusion).replace("$b", Array.isArray(choices[1].conclusion) ? choices[1].conclusion[0] : choices[1].conclusion);
      question.proofData = {
        operator: operandNames[operandIndex],
        left: choices[0].isValid,
        right: choices[1].isValid
      };
      const left = choices[0].isValid;
      const right = choices[1].isValid;
      const binaryResults = {
        AND: left && right,
        NAND: !(left && right),
        OR: left || right,
        NOR: !(left || right),
        XOR: left !== right,
        XNOR: left === right
      };
      question.isValid = binaryResults[operandNames[operandIndex]];
    } while (safe-- && flip !== question.isValid);
    if (safe <= 0) {
      throw new Error("MAXIMUM NUMBER OF ITERATIONS REACHED!");
    }
    return question;
  }
  static {
    this.ɵfac = function SyllogimousService_Factory(t) {
      return new (t || SyllogimousService)(_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵinject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_18__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_19__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵinject"](_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_12__.ProgressAndPerformanceService), _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵinject"](_game_timer_service__WEBPACK_IMPORTED_MODULE_13__.GameTimerService), _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵinject"](_training_service__WEBPACK_IMPORTED_MODULE_14__.TrainingService), _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵinject"](_logic_lab_service__WEBPACK_IMPORTED_MODULE_15__.LogicLabService), _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵinject"](_explanation_service__WEBPACK_IMPORTED_MODULE_16__.ExplanationService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵdefineInjectable"]({
      token: SyllogimousService,
      factory: SyllogimousService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 3614:
/*!**********************************************************!*\
  !*** ./src/app/syllogimous/services/training.service.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DEFAULT_TRAINING_PREFERENCES": () => (/* binding */ DEFAULT_TRAINING_PREFERENCES),
/* harmony export */   "TrainingService": () => (/* binding */ TrainingService)
/* harmony export */ });
/* harmony import */ var _constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../constants/local-storage.constants */ 6376);
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../constants/question.constants */ 6189);
/* harmony import */ var _constants_settings_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../constants/settings.constants */ 8266);
/* harmony import */ var _constants_training_constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../constants/training.constants */ 6825);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _progress_and_performance_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./progress-and-performance.service */ 2740);






const DEFAULT_TRAINING_PREFERENCES = {
  sessionMinutes: 20,
  questionTimerSeconds: 30,
  adaptiveMix: true,
  logicComplexity: 1,
  focusReading: false,
  visualNoise: false,
  connectionBranching: true,
  backtracking180: true,
  negation: false,
  metaRelations: false,
  stimuli: {
    tlbcCodes: true,
    garbageWords: true,
    meaningfulNouns: true,
    meaningfulAdjectives: true,
    emoji: true,
    abstractSymbols: true
  }
};
class TrainingService {
  constructor(progress) {
    this.progress = progress;
  }
  getPreferences() {
    try {
      const stored = JSON.parse(localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_TRAINING_PREFERENCES) || "{}");
      return {
        ...DEFAULT_TRAINING_PREFERENCES,
        ...stored,
        stimuli: {
          ...DEFAULT_TRAINING_PREFERENCES.stimuli,
          ...(stored.stimuli || {})
        }
      };
    } catch {
      return structuredClone(DEFAULT_TRAINING_PREFERENCES);
    }
  }
  savePreferences(preferences) {
    const safe = {
      ...preferences,
      sessionMinutes: Math.max(5, Math.min(60, Number(preferences.sessionMinutes) || 20)),
      logicComplexity: Math.max(1, Math.min(5, Number(preferences.logicComplexity) || 1)),
      questionTimerSeconds: Math.max(10, Math.min(240, Number(preferences.questionTimerSeconds) || 30))
    };
    if (!Object.values(safe.stimuli).some(Boolean)) {
      safe.stimuli.tlbcCodes = true;
    }
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_TRAINING_PREFERENCES, JSON.stringify(safe));
  }
  startSession(category, durationMinutes) {
    const minutes = Math.max(5, Math.min(60, durationMinutes || this.getPreferences().sessionMinutes));
    const now = Date.now();
    const session = {
      category,
      startedAt: now,
      endsAt: now + minutes * 60 * 1000,
      questionsAnswered: 0,
      correct: 0,
      incorrect: 0,
      timeouts: 0,
      currentStreak: 0,
      bestStreak: 0,
      typeCounts: {}
    };
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_ACTIVE_TRAINING_SESSION, JSON.stringify(session));
    return session;
  }
  getActiveSession() {
    try {
      const stored = localStorage.getItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_ACTIVE_TRAINING_SESSION);
      return stored ? JSON.parse(stored) : undefined;
    } catch {
      localStorage.removeItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_ACTIVE_TRAINING_SESSION);
      return undefined;
    }
  }
  clearSession() {
    localStorage.removeItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_ACTIVE_TRAINING_SESSION);
  }
  getRemainingMs() {
    const session = this.getActiveSession();
    return session ? Math.max(0, session.endsAt - Date.now()) : 0;
  }
  isSessionExpired() {
    const session = this.getActiveSession();
    return !!session && Date.now() >= session.endsAt;
  }
  recordAnswer(type, answer, isValid) {
    const session = this.getActiveSession();
    if (!session) return;
    session.questionsAnswered++;
    session.typeCounts[type] = (session.typeCounts[type] || 0) + 1;
    if (answer === undefined) {
      session.timeouts++;
      session.currentStreak = 0;
    } else if (answer === isValid) {
      session.correct++;
      session.currentStreak++;
      session.bestStreak = Math.max(session.bestStreak, session.currentStreak);
    } else {
      session.incorrect++;
      session.currentStreak = 0;
    }
    localStorage.setItem(_constants_local_storage_constants__WEBPACK_IMPORTED_MODULE_0__.LS_ACTIVE_TRAINING_SESSION, JSON.stringify(session));
  }
  getQuestionTypes(category) {
    return (0,_constants_training_constants__WEBPACK_IMPORTED_MODULE_3__.getTrainingCategory)(category)?.questionTypes || Object.values(_constants_question_constants__WEBPACK_IMPORTED_MODULE_1__.EnumQuestionType);
  }
  getTypeMastery(type) {
    const unit = this.progress.getTrainingUnit(type);
    const attempts = unit.right + unit.wrong + unit.timeout;
    const accuracy = attempts ? unit.right / attempts : 0;
    const params = _constants_settings_constants__WEBPACK_IMPORTED_MODULE_2__.QUESTION_TYPE_SETTING_PARAMS[type];
    const premiseRange = Math.max(1, params.maxNumOfPremises - params.minNumOfPremises);
    const premiseProgress = (unit.premises - params.minNumOfPremises) / premiseRange;
    return Math.max(0, Math.min(1, accuracy * 0.7 + premiseProgress * 0.3));
  }
  pickAdaptiveType(types) {
    const weighted = types.map(type => {
      const unit = this.progress.getTrainingUnit(type);
      const attempts = unit.right + unit.wrong + unit.timeout;
      const exploration = attempts < 3 ? 2 : 0;
      return {
        type,
        weight: 1 + (1 - this.getTypeMastery(type)) * 5 + exploration
      };
    });
    const total = weighted.reduce((sum, item) => sum + item.weight, 0);
    let cursor = Math.random() * total;
    for (const item of weighted) {
      cursor -= item.weight;
      if (cursor <= 0) return item.type;
    }
    return weighted[weighted.length - 1].type;
  }
  getCategoryProgress(category) {
    const types = this.getQuestionTypes(category);
    const units = types.map(type => ({
      type,
      unit: this.progress.getTrainingUnit(type)
    }));
    const questions = units.reduce((sum, entry) => sum + entry.unit.right + entry.unit.wrong + entry.unit.timeout, 0);
    const correct = units.reduce((sum, entry) => sum + entry.unit.right, 0);
    const accuracy = questions ? correct / questions : 0;
    const mastery = Math.round(100 * types.reduce((sum, type) => sum + this.getTypeMastery(type), 0) / types.length);
    const weakestType = [...types].sort((a, b) => this.getTypeMastery(a) - this.getTypeMastery(b))[0];
    return {
      level: Math.min(5, 1 + Math.floor(mastery / 20)),
      mastery,
      stars: Math.min(5, Math.floor(mastery / 20)),
      questions,
      accuracy,
      weakestType
    };
  }
  getAllCategoryProgress() {
    return _constants_training_constants__WEBPACK_IMPORTED_MODULE_3__.TRAINING_CATEGORIES.reduce((result, category) => {
      result[category.id] = this.getCategoryProgress(category.id);
      return result;
    }, {});
  }
  getTrainingStreak() {
    const progress = this.progress.getDailyProgress();
    let date = new Date();
    const today = date.toISOString().split("T")[0];
    if (!(progress[today] > 0)) date.setDate(date.getDate() - 1);
    let streak = 0;
    while (progress[date.toISOString().split("T")[0]] > 0) {
      streak++;
      date.setDate(date.getDate() - 1);
    }
    return streak;
  }
  static {
    this.ɵfac = function TrainingService_Factory(t) {
      return new (t || TrainingService)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_progress_and_performance_service__WEBPACK_IMPORTED_MODULE_4__.ProgressAndPerformanceService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
      token: TrainingService,
      factory: TrainingService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 4724:
/*!******************************************************!*\
  !*** ./src/app/syllogimous/syllogimous.component.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SyllogimousComponent": () => (/* binding */ SyllogimousComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 4793);


class SyllogimousComponent {
  ngAfterViewInit() {
    const greatTitle = document.querySelector(".great-title");
    if (greatTitle) {
      greatTitle.style.marginBottom = "-50px";
      const t = setInterval(() => {
        if (!parseInt(greatTitle.style.marginBottom)) {
          return clearInterval(t);
        }
        greatTitle.style.marginBottom = parseInt(greatTitle.style.marginBottom) + 1 + "px";
      }, 10);
    }
  }
  static {
    this.ɵfac = function SyllogimousComponent_Factory(t) {
      return new (t || SyllogimousComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: SyllogimousComponent,
      selectors: [["app-syllogimous"]],
      decls: 1,
      vars: 0,
      consts: [[1, "d-none"]],
      template: function SyllogimousComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet", 0);
        }
      },
      dependencies: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterOutlet],
      styles: ["[_nghost-%COMP%] {\n  display: grid;\n  place-items: center;\n  height: 100svh;\n  background-color: #8EC5FC;\n  background-image: linear-gradient(62deg, rgba(142, 197, 252, 0.5333333333) 0%, rgba(224, 195, 252, 0.5333333333) 100%), url('assets/images/bg.avif');\n  background-size: cover;\n}"]
    });
  }
}

/***/ }),

/***/ 3456:
/*!***************************************************!*\
  !*** ./src/app/syllogimous/syllogimous.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SyllogimousModule": () => (/* binding */ SyllogimousModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _syllogimous_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./syllogimous.component */ 4724);
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/shared/shared.module */ 4466);
/* harmony import */ var _components_modal_level_change_modal_level_change_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/modal-level-change/modal-level-change.component */ 8487);
/* harmony import */ var _components_card_card_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/card/card.component */ 8640);
/* harmony import */ var _pages_intro_intro_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./pages/intro/intro.component */ 3995);
/* harmony import */ var _pages_start_start_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./pages/start/start.component */ 2080);
/* harmony import */ var _pages_tutorial_tutorial_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./pages/tutorial/tutorial.component */ 7885);
/* harmony import */ var _pages_history_history_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./pages/history/history.component */ 5773);
/* harmony import */ var _pages_game_game_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./pages/game/game.component */ 848);
/* harmony import */ var _pages_feedback_feedback_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./pages/feedback/feedback.component */ 7089);
/* harmony import */ var _pages_stats_stats_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./pages/stats/stats.component */ 5567);
/* harmony import */ var _pages_tutorials_tutorials_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./pages/tutorials/tutorials.component */ 3652);
/* harmony import */ var _pages_tutorial_distinction_distinction_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./pages/tutorial/distinction/distinction.component */ 35);
/* harmony import */ var _pages_tutorial_syllogism_syllogism_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./pages/tutorial/syllogism/syllogism.component */ 8594);
/* harmony import */ var _pages_tutorial_comparison_numerical_comparison_numerical_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./pages/tutorial/comparison-numerical/comparison-numerical.component */ 9035);
/* harmony import */ var _pages_tutorial_comparison_chronological_comparison_chronological_component__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./pages/tutorial/comparison-chronological/comparison-chronological.component */ 9929);
/* harmony import */ var _pages_tutorial_direction_direction_component__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./pages/tutorial/direction/direction.component */ 8538);
/* harmony import */ var _pages_tutorial_direction3D_spatial_direction3D_spatial_component__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./pages/tutorial/direction3D-spatial/direction3D-spatial.component */ 9400);
/* harmony import */ var _pages_tutorial_direction3D_temporal_direction3D_temporal_component__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./pages/tutorial/direction3D-temporal/direction3D-temporal.component */ 4962);
/* harmony import */ var _pages_tutorial_analogy_analogy_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./pages/tutorial/analogy/analogy.component */ 4490);
/* harmony import */ var _pages_tutorial_binary_binary_component__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./pages/tutorial/binary/binary.component */ 1511);
/* harmony import */ var _pages_tutorial_linear_arrangement_linear_arrangement_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./pages/tutorial/linear-arrangement/linear-arrangement.component */ 4623);
/* harmony import */ var _pages_tutorial_circular_arrangement_circular_arrangement_component__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./pages/tutorial/circular-arrangement/circular-arrangement.component */ 4706);
/* harmony import */ var _pages_stats_accuracy_stats_accuracy_stats_component__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./pages/stats/accuracy-stats/accuracy-stats.component */ 7018);
/* harmony import */ var _pages_stats_error_analysis_error_analysis_component__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./pages/stats/error-analysis/error-analysis.component */ 3534);
/* harmony import */ var _pages_stats_tier_stats_tier_stats_component__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./pages/stats/tier-stats/tier-stats.component */ 1204);
/* harmony import */ var _pages_stats_time_based_stats_time_based_stats_component__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./pages/stats/time-based-stats/time-based-stats.component */ 7639);
/* harmony import */ var _pages_stats_type_based_stats_type_based_stats_component__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./pages/stats/type-based-stats/type-based-stats.component */ 7982);
/* harmony import */ var _services_stats_export_service__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./services/stats-export.service */ 1506);
/* harmony import */ var _components_card_card_dropdown_card_dropdown_component__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ./components/card/card-dropdown/card-dropdown.component */ 883);
/* harmony import */ var _pages_settings_timer_choose_timer_choose_component__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ./pages/settings/timer-choose/timer-choose.component */ 1532);
/* harmony import */ var _pages_playground_mode_playground_mode_component__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ./pages/playground-mode/playground-mode.component */ 2120);
/* harmony import */ var _components_progress_and_performance_progress_and_performance_component__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ./components/progress-and-performance/progress-and-performance.component */ 170);
/* harmony import */ var _pages_settings_game_mode_choose_game_mode_choose_component__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ./pages/settings/game-mode-choose/game-mode-choose.component */ 9871);
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ./constants/question.constants */ 6189);
/* harmony import */ var _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ./constants/syllogimous.constants */ 9182);
/* harmony import */ var _pages_tiers_matrix_tiers_matrix_component__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ./pages/tiers-matrix/tiers-matrix.component */ 1388);
/* harmony import */ var _pages_other_games_other_games_component__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ./pages/other-games/other-games.component */ 9105);
/* harmony import */ var _pages_settings_settings_component__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ./pages/settings/settings.component */ 6708);
/* harmony import */ var _pages_tutorial_graph_matching_graph_matching_component__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ./pages/tutorial/graph-matching/graph-matching.component */ 8827);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! @angular/core */ 4650);












































const routes = [{
  path: '',
  component: _syllogimous_component__WEBPACK_IMPORTED_MODULE_0__.SyllogimousComponent,
  children: [{
    path: "",
    redirectTo: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.Intro,
    pathMatch: "full"
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.Intro,
    component: _pages_intro_intro_component__WEBPACK_IMPORTED_MODULE_4__.IntroComponent
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.Start,
    component: _pages_start_start_component__WEBPACK_IMPORTED_MODULE_5__.StartComponent
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.Game,
    component: _pages_game_game_component__WEBPACK_IMPORTED_MODULE_8__.GameComponent
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.Stats,
    component: _pages_stats_stats_component__WEBPACK_IMPORTED_MODULE_10__.StatsComponent
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.History,
    component: _pages_history_history_component__WEBPACK_IMPORTED_MODULE_7__.HistoryComponent
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.Feedback,
    component: _pages_feedback_feedback_component__WEBPACK_IMPORTED_MODULE_9__.FeedbackComponent
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.Settings,
    component: _pages_settings_settings_component__WEBPACK_IMPORTED_MODULE_38__.SettingsComponent
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.Tutorials,
    component: _pages_tutorials_tutorials_component__WEBPACK_IMPORTED_MODULE_11__.TutorialsComponent
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.Tutorial,
    component: _pages_tutorial_tutorial_component__WEBPACK_IMPORTED_MODULE_6__.TutorialComponent,
    children: [{
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.Distinction,
      component: _pages_tutorial_distinction_distinction_component__WEBPACK_IMPORTED_MODULE_12__.TutorialDistinctionComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.ComparisonNumerical,
      component: _pages_tutorial_comparison_numerical_comparison_numerical_component__WEBPACK_IMPORTED_MODULE_14__.TutorialComparisonNumericalComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.ComparisonChronological,
      component: _pages_tutorial_comparison_chronological_comparison_chronological_component__WEBPACK_IMPORTED_MODULE_15__.TutorialComparisonChronologicalComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.Syllogism,
      component: _pages_tutorial_syllogism_syllogism_component__WEBPACK_IMPORTED_MODULE_13__.TutorialSyllogismComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.LinearArrangement,
      component: _pages_tutorial_linear_arrangement_linear_arrangement_component__WEBPACK_IMPORTED_MODULE_21__.TutorialLinearArrangementComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.CircularArrangement,
      component: _pages_tutorial_circular_arrangement_circular_arrangement_component__WEBPACK_IMPORTED_MODULE_22__.TutorialCircularArrangementComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.Direction,
      component: _pages_tutorial_direction_direction_component__WEBPACK_IMPORTED_MODULE_16__.TutorialDirectionComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.Direction3DSpatial,
      component: _pages_tutorial_direction3D_spatial_direction3D_spatial_component__WEBPACK_IMPORTED_MODULE_17__.TutorialDirection3DSpatialComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.Direction3DTemporal,
      component: _pages_tutorial_direction3D_temporal_direction3D_temporal_component__WEBPACK_IMPORTED_MODULE_18__.TutorialDirection3DTemporalComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.GraphMatching,
      component: _pages_tutorial_graph_matching_graph_matching_component__WEBPACK_IMPORTED_MODULE_39__.TutorialGraphMatchingComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.Analogy,
      component: _pages_tutorial_analogy_analogy_component__WEBPACK_IMPORTED_MODULE_19__.TutorialAnalogyComponent
    }, {
      path: _constants_question_constants__WEBPACK_IMPORTED_MODULE_34__.EnumQuestionType.Binary,
      component: _pages_tutorial_binary_binary_component__WEBPACK_IMPORTED_MODULE_20__.TutorialBinaryComponent
    }]
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.TiersMatrix,
    component: _pages_tiers_matrix_tiers_matrix_component__WEBPACK_IMPORTED_MODULE_36__.TiersMatrixComponent
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.PlaygroundMode,
    component: _pages_playground_mode_playground_mode_component__WEBPACK_IMPORTED_MODULE_31__.PlaygroundModeComponent
  }, {
    path: _constants_syllogimous_constants__WEBPACK_IMPORTED_MODULE_35__.EnumScreens.OtherGames,
    component: _pages_other_games_other_games_component__WEBPACK_IMPORTED_MODULE_37__.OtherGamesComponent
  }]
}];
class SyllogimousModule {
  static {
    this.ɵfac = function SyllogimousModule_Factory(t) {
      return new (t || SyllogimousModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_40__["ɵɵdefineNgModule"]({
      type: SyllogimousModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_40__["ɵɵdefineInjector"]({
      providers: [_services_stats_export_service__WEBPACK_IMPORTED_MODULE_28__.StatsExportService],
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_41__.CommonModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_1__.SharedModule, _angular_router__WEBPACK_IMPORTED_MODULE_42__.RouterModule.forChild(routes)]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_40__["ɵɵsetNgModuleScope"](SyllogimousModule, {
    declarations: [_syllogimous_component__WEBPACK_IMPORTED_MODULE_0__.SyllogimousComponent, _components_card_card_component__WEBPACK_IMPORTED_MODULE_3__.CardComponent, _components_modal_level_change_modal_level_change_component__WEBPACK_IMPORTED_MODULE_2__.ModalLevelChangeComponent, _pages_intro_intro_component__WEBPACK_IMPORTED_MODULE_4__.IntroComponent, _pages_start_start_component__WEBPACK_IMPORTED_MODULE_5__.StartComponent, _pages_history_history_component__WEBPACK_IMPORTED_MODULE_7__.HistoryComponent, _pages_game_game_component__WEBPACK_IMPORTED_MODULE_8__.GameComponent, _pages_feedback_feedback_component__WEBPACK_IMPORTED_MODULE_9__.FeedbackComponent, _pages_tutorials_tutorials_component__WEBPACK_IMPORTED_MODULE_11__.TutorialsComponent, _pages_tutorial_tutorial_component__WEBPACK_IMPORTED_MODULE_6__.TutorialComponent, _pages_tutorial_distinction_distinction_component__WEBPACK_IMPORTED_MODULE_12__.TutorialDistinctionComponent, _pages_tutorial_comparison_numerical_comparison_numerical_component__WEBPACK_IMPORTED_MODULE_14__.TutorialComparisonNumericalComponent, _pages_tutorial_comparison_chronological_comparison_chronological_component__WEBPACK_IMPORTED_MODULE_15__.TutorialComparisonChronologicalComponent, _pages_tutorial_syllogism_syllogism_component__WEBPACK_IMPORTED_MODULE_13__.TutorialSyllogismComponent, _pages_tutorial_linear_arrangement_linear_arrangement_component__WEBPACK_IMPORTED_MODULE_21__.TutorialLinearArrangementComponent, _pages_tutorial_circular_arrangement_circular_arrangement_component__WEBPACK_IMPORTED_MODULE_22__.TutorialCircularArrangementComponent, _pages_tutorial_direction_direction_component__WEBPACK_IMPORTED_MODULE_16__.TutorialDirectionComponent, _pages_tutorial_direction3D_spatial_direction3D_spatial_component__WEBPACK_IMPORTED_MODULE_17__.TutorialDirection3DSpatialComponent, _pages_tutorial_direction3D_temporal_direction3D_temporal_component__WEBPACK_IMPORTED_MODULE_18__.TutorialDirection3DTemporalComponent, _pages_tutorial_graph_matching_graph_matching_component__WEBPACK_IMPORTED_MODULE_39__.TutorialGraphMatchingComponent, _pages_tutorial_analogy_analogy_component__WEBPACK_IMPORTED_MODULE_19__.TutorialAnalogyComponent, _pages_tutorial_binary_binary_component__WEBPACK_IMPORTED_MODULE_20__.TutorialBinaryComponent, _pages_stats_stats_component__WEBPACK_IMPORTED_MODULE_10__.StatsComponent, _pages_stats_accuracy_stats_accuracy_stats_component__WEBPACK_IMPORTED_MODULE_23__.AccuracyStatsComponent, _pages_stats_error_analysis_error_analysis_component__WEBPACK_IMPORTED_MODULE_24__.ErrorAnalysisComponent, _pages_stats_tier_stats_tier_stats_component__WEBPACK_IMPORTED_MODULE_25__.TierStatsComponent, _pages_stats_time_based_stats_time_based_stats_component__WEBPACK_IMPORTED_MODULE_26__.TimeBasedStatsComponent, _pages_stats_type_based_stats_type_based_stats_component__WEBPACK_IMPORTED_MODULE_27__.TypeBasedStatsComponent, _components_card_card_dropdown_card_dropdown_component__WEBPACK_IMPORTED_MODULE_29__.CardDropdownComponent, _pages_playground_mode_playground_mode_component__WEBPACK_IMPORTED_MODULE_31__.PlaygroundModeComponent, _pages_settings_timer_choose_timer_choose_component__WEBPACK_IMPORTED_MODULE_30__.TimerChooseComponent, _components_progress_and_performance_progress_and_performance_component__WEBPACK_IMPORTED_MODULE_32__.DailyProgressComponent, _pages_settings_game_mode_choose_game_mode_choose_component__WEBPACK_IMPORTED_MODULE_33__.GameModeChooseComponent, _pages_tiers_matrix_tiers_matrix_component__WEBPACK_IMPORTED_MODULE_36__.TiersMatrixComponent, _pages_other_games_other_games_component__WEBPACK_IMPORTED_MODULE_37__.OtherGamesComponent, _pages_settings_settings_component__WEBPACK_IMPORTED_MODULE_38__.SettingsComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_41__.CommonModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_1__.SharedModule, _angular_router__WEBPACK_IMPORTED_MODULE_42__.RouterModule]
  });
})();

/***/ }),

/***/ 3476:
/*!*********************************************!*\
  !*** ./src/app/syllogimous/utils/logger.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Logger": () => (/* binding */ Logger)
/* harmony export */ });
class Logger {
  constructor(level = "info", isVerbose = false) {
    this.level = level;
    this.isVerbose = isVerbose;
  }
  setLevel(level) {
    this.level = level;
  }
  setVerbose(isVerbose) {
    this.isVerbose = isVerbose;
  }
  shouldLog(level) {
    const order = {
      "debug": 0,
      "info": 1,
      "warn": 2,
      "error": 3
    };
    return order[level] >= order[this.level];
  }
  log(level, message, ...optionalParams) {
    if (this.shouldLog(level)) {
      if (this.isVerbose) {
        console.log(`[${level.toUpperCase()}]`, message, ...optionalParams);
      } else {
        console.log(`[${level.toUpperCase()}]`, message);
      }
    }
  }
  debug(message, ...optionalParams) {
    this.log("debug", message, ...optionalParams);
  }
  info(message, ...optionalParams) {
    this.log("info", message, ...optionalParams);
  }
  warn(message, ...optionalParams) {
    this.log("warn", message, ...optionalParams);
  }
  error(message, ...optionalParams) {
    this.log("error", message, ...optionalParams);
  }
}

/***/ }),

/***/ 8251:
/*!*****************************************************!*\
  !*** ./src/app/syllogimous/utils/question.utils.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "areGraphsIsomorphic": () => (/* binding */ areGraphsIsomorphic),
/* harmony export */   "b2n": () => (/* binding */ b2n),
/* harmony export */   "coinFlip": () => (/* binding */ coinFlip),
/* harmony export */   "createMetaRelationships": () => (/* binding */ createMetaRelationships),
/* harmony export */   "extractSubjects": () => (/* binding */ extractSubjects),
/* harmony export */   "fixBinaryInstructions": () => (/* binding */ fixBinaryInstructions),
/* harmony export */   "genBinKey": () => (/* binding */ genBinKey),
/* harmony export */   "getCircularWays": () => (/* binding */ getCircularWays),
/* harmony export */   "getLinearWays": () => (/* binding */ getLinearWays),
/* harmony export */   "getMetaReplacer": () => (/* binding */ getMetaReplacer),
/* harmony export */   "getRandomRuleInvalid": () => (/* binding */ getRandomRuleInvalid),
/* harmony export */   "getRandomRuleValid": () => (/* binding */ getRandomRuleValid),
/* harmony export */   "getRandomSymbols": () => (/* binding */ getRandomSymbols),
/* harmony export */   "getRelation": () => (/* binding */ getRelation),
/* harmony export */   "getSyllogism": () => (/* binding */ getSyllogism),
/* harmony export */   "getSymbols": () => (/* binding */ getSymbols),
/* harmony export */   "horizontalShuffleArrangement": () => (/* binding */ horizontalShuffleArrangement),
/* harmony export */   "interpolateArrangementRelationship": () => (/* binding */ interpolateArrangementRelationship),
/* harmony export */   "isPremiseLikeConclusion": () => (/* binding */ isPremiseLikeConclusion),
/* harmony export */   "metarelateArrangement": () => (/* binding */ metarelateArrangement),
/* harmony export */   "pickUniqueItems": () => (/* binding */ pickUniqueItems),
/* harmony export */   "shuffle": () => (/* binding */ shuffle)
/* harmony export */ });
/* harmony import */ var _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../constants/question.constants */ 6189);
/* harmony import */ var _constants_stimulus_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../constants/stimulus.constants */ 3024);



const b2n = b => +b;
function genBinKey(booleans) {
  return booleans.map(value => value ? '1' : '0').join('');
}
function coinFlip() {
  return Math.random() > 0.5;
}
function pickUniqueItems(array, n) {
  const copy = [...array];
  const picked = [];
  while (n > 0) {
    const rnd = Math.floor(Math.random() * copy.length);
    picked.push(copy.splice(rnd, 1)[0]);
    n--;
  }
  return {
    picked,
    remaining: copy
  };
}
function shuffle(array) {
  let currentIndex = array.length,
    randomIndex;
  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}
function getRandomRuleValid() {
  return _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.VALID_RULES[Math.floor(Math.random() * _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.VALID_RULES.length)];
}
function getRandomRuleInvalid() {
  let rule;
  while (!rule || _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.VALID_RULES.includes(rule)) {
    rule = "";
    for (let i = 0; i < 3; i++) {
      rule += Math.floor(Math.random() * 4); // Form
    }

    rule += 1 + Math.floor(Math.random() * 4); // Figure
  }

  return rule;
}
function extractSubjects(phrase) {
  return [...phrase.matchAll(/<span class="subject">(.*?)<\/span>/g)].map(a => a[1]);
}
function isPremiseLikeConclusion(premises, conclusion) {
  const subjectsOfPremises = premises.map(p => extractSubjects(p));
  const subjectsOfConclusion = extractSubjects(conclusion);
  for (const subjects of subjectsOfPremises) {
    const toCompare = subjectsOfConclusion[0] + subjectsOfConclusion[1];
    if (subjects[0] + subjects[1] === toCompare || subjects[1] + subjects[0] === toCompare) return true;
  }
  return false;
}
function getSymbols(settings) {
  const stimuli = settings.stimuli;
  if (!stimuli) {
    return settings.enabled.meaningfulWords ? [..._constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.NOUNS] : [..._constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.STRINGS];
  }
  const symbols = [];
  if (stimuli.tlbcCodes) symbols.push(..._constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.STRINGS);
  if (stimuli.garbageWords) symbols.push(...(0,_constants_stimulus_constants__WEBPACK_IMPORTED_MODULE_1__.createGarbageWordPool)());
  if (stimuli.meaningfulNouns) symbols.push(..._constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.NOUNS);
  if (stimuli.meaningfulAdjectives) symbols.push(..._constants_stimulus_constants__WEBPACK_IMPORTED_MODULE_1__.ADJECTIVES);
  if (stimuli.emoji) symbols.push(..._constants_stimulus_constants__WEBPACK_IMPORTED_MODULE_1__.EMOJI_SYMBOLS);
  if (stimuli.abstractSymbols) symbols.push(..._constants_stimulus_constants__WEBPACK_IMPORTED_MODULE_1__.ABSTRACT_SYMBOLS);
  return [...new Set(symbols.length ? symbols : _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.STRINGS)];
}
function getRandomSymbols(settings, length) {
  const symbols = getSymbols(settings);
  const seen = new Set();
  return Array(length).fill(0).map(() => {
    let rnd = Math.floor(Math.random() * symbols.length);
    while (seen.has(rnd)) {
      rnd = Math.floor(Math.random() * symbols.length);
    }
    seen.add(rnd);
    return symbols[rnd];
  });
}
function getSyllogism(settings, s, p, m, rule) {
  const _forms = !settings.enabled.negation ? _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.FORMS[0] : pickUniqueItems(_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.FORMS, 1).picked[0];
  let major = _forms[+rule[0]];
  let minor = _forms[+rule[1]];
  let conclusion = _forms[+rule[2]];
  const figure = +rule[3];
  switch (figure) {
    case 1:
      major = major.replace("$", m);
      major = major.replace("$", p);
      minor = minor.replace("$", s);
      minor = minor.replace("$", m);
      break;
    case 2:
      major = major.replace("$", p);
      major = major.replace("$", m);
      minor = minor.replace("$", s);
      minor = minor.replace("$", m);
      break;
    case 3:
      major = major.replace("$", m);
      major = major.replace("$", p);
      minor = minor.replace("$", m);
      minor = minor.replace("$", s);
      break;
    case 4:
      major = major.replace("$", p);
      major = major.replace("$", m);
      minor = minor.replace("$", m);
      minor = minor.replace("$", s);
      break;
  }
  conclusion = conclusion.replace("$", s);
  conclusion = conclusion.replace("$", p);
  return [major, minor, conclusion];
}
function getMetaReplacer(settings, choosenPair, relations, negations) {
  const choosenSubjects = [...choosenPair.picked[0].matchAll(/<span class="subject">(.*?)<\/span>/g)];
  const [a, b] = choosenSubjects.map(m => m[1]);
  const isSameAs = relations[0] === relations[1] === (negations[0] === negations[1]);
  const relation = getRelation(settings, _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Distinction, isSameAs);
  return `$1 ${relation} (<span class="subject">${a}</span> to <span class="subject">${b}</span>) to `;
}
function getRelation(settings, type, isPositive) {
  let positive = "";
  let negative = "";
  switch (type) {
    case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Distinction:
      positive = "same as";
      negative = "opposite of";
      break;
    case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonNumerical:
      positive = "more than";
      negative = "less than";
      break;
    case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.ComparisonChronological:
      positive = "after";
      negative = "before";
      break;
  }
  let relation = isPositive ? positive : negative;
  if (settings.enabled.negation && coinFlip()) {
    switch (relation) {
      case positive:
        relation = `<span class="is-negated">${negative}</span>`;
        break;
      case negative:
        relation = `<span class="is-negated">${positive}</span>`;
        break;
    }
  }
  return relation;
}
function createMetaRelationships(settings, question, length) {
  // Substitute a variable number of premises with meta-relations
  if (settings.enabled.meta && coinFlip()) {
    const numOfMetaRelationships = 1 + Math.floor(Math.random() * Math.floor((length - 1) / 2));
    question.metaRelations += numOfMetaRelationships;
    let subjects = [];
    if (question.type === _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Distinction) {
      subjects = question.buckets.reduce((a, c, i) => [...a, ...c.map(b => ({
        value: i,
        subject: b[0]
      }))], []);
    } else if (Object.keys(question.scalarValues || {}).length) {
      subjects = Object.entries(question.scalarValues).map(([subject, value]) => ({
        value,
        subject
      }));
    } else {
      subjects = question.bucket.map((c, i, a) => ({
        value: a.length - i,
        subject: c
      }), []);
    }
    const {
      picked: pickedPremises,
      remaining: remainingPremises
    } = pickUniqueItems(question.premises, numOfMetaRelationships);
    const pickedPremisesSubjects = pickedPremises.map(extractSubjects);
    const remainingPremisesSubjects = remainingPremises.map(extractSubjects);
    const bidirectionalRelationshipMap = remainingPremisesSubjects.reduce((acc, [a, b]) => (acc[a] = acc[a] || [], acc[a].push(b), acc[b] = acc[b] || [], acc[b].push(a), acc), {});
    const newPremises = [];
    for (const premiseSubjects of pickedPremisesSubjects) {
      const [a, b] = premiseSubjects.map(ps => subjects.find(s => ps === s.subject));
      const {
        picked
      } = pickUniqueItems(Object.entries(bidirectionalRelationshipMap), 1);
      let _c = "";
      let _d = "";
      if (picked[0][1].length > 1) {
        // Indirect relation
        _c = picked[0][1][0];
        _d = picked[0][1][1];
      } else {
        _c = picked[0][0]; // Direct relation
        _d = picked[0][1][0];
      }
      const c = subjects.find(s => s.subject === _c);
      const d = subjects.find(s => s.subject === _d);
      let isSame = false;
      if (question.type === _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.Distinction) {
        isSame = a.value === b.value === (c.value === d.value);
      } else {
        isSame = a.value < b.value === c.value < d.value;
      }
      if (isSame) {
        // Same
        if (settings.enabled.negation && coinFlip()) {
          newPremises.push(`<span class="subject">${a.subject}</span> relates to <span class="subject">${b.subject}</span> in the <span class="is-negated">opposite</span> way that <span class="subject">${c.subject}</span> relates to <span class="subject">${d.subject}</span>`);
        } else {
          newPremises.push(`<span class="subject">${a.subject}</span> relates to <span class="subject">${b.subject}</span> in the same way that <span class="subject">${c.subject}</span> relates to <span class="subject">${d.subject}</span>`);
        }
      } else {
        // Different
        if (settings.enabled.negation && coinFlip()) {
          newPremises.push(`<span class="subject">${a.subject}</span> relates to <span class="subject">${b.subject}</span> in the <span class="is-negated">same</span> way that <span class="subject">${c.subject}</span> relates to <span class="subject">${d.subject}</span>`);
        } else {
          newPremises.push(`<span class="subject">${a.subject}</span> relates to <span class="subject">${b.subject}</span> in the opposite way that <span class="subject">${c.subject}</span> relates to <span class="subject">${d.subject}</span>`);
        }
      }
    }
    newPremises.push(...remainingPremises);
    question.premises = newPremises;
  }
}
/** This methods modifies some premises with meta-relationships */
function metarelateArrangement(premises) {
  premises.forEach(premise => {
    premise.metaRelationships = premises.filter(p => p.uid !== premise.uid).filter(p => p.relationship.description === premise.relationship.description && p.relationship.steps === premise.relationship.steps);
  });
}
function horizontalShuffleArrangement(premises) {
  const switchSubjects = premise => [premise.a, premise.b] = [premise.b, premise.a];
  premises.forEach(premise => {
    if (premise.relationship && coinFlip()) {
      switch (premise.relationship.description) {
        case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.AdjacentLeft:
          {
            premise.relationship.description = _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.AdjacentRight;
            switchSubjects(premise);
            break;
          }
        case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.AdjacentRight:
          {
            premise.relationship.description = _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.AdjacentLeft;
            switchSubjects(premise);
            break;
          }
        case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.NStepsLeft:
          {
            premise.relationship.description = _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.NStepsRight;
            switchSubjects(premise);
            break;
          }
        case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.NStepsRight:
          {
            premise.relationship.description = _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.NStepsLeft;
            switchSubjects(premise);
            break;
          }
        case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Next:
          {
            switchSubjects(premise);
            break;
          }
        case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.InFront:
          {
            switchSubjects(premise);
            break;
          }
        case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Left:
          {
            premise.relationship.description = _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Right;
            switchSubjects(premise);
            break;
          }
        case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Right:
          {
            premise.relationship.description = _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Left;
            switchSubjects(premise);
            break;
          }
      }
    }
  });
}
function getLinearWays(i, j, _, forConclusion = false, precise = false) {
  const isAdjLeft = i + 1 === j;
  const isAdjRight = i - 1 === j;
  const isNext = isAdjLeft || isAdjRight;
  const isLeft = i < j;
  const isRight = i > j;
  const steps = Math.abs(i - j);
  const ways = {
    [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.AdjacentLeft]: {
      possible: isAdjLeft,
      steps
    },
    [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.AdjacentRight]: {
      possible: isAdjRight,
      steps
    },
    [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.NStepsLeft]: {
      possible: isLeft,
      steps
    },
    [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.NStepsRight]: {
      possible: isRight,
      steps
    }
  };
  if (forConclusion) {
    ways[_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Next] = {
      possible: isNext,
      steps
    };
    if (!precise) {
      ways[_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Left] = {
        possible: isLeft,
        steps: -Infinity
      };
      ways[_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Right] = {
        possible: isRight,
        steps: -Infinity
      };
    }
  }
  return ways;
}
;
function getCircularWays(i, j, numOfEls, forConclusion = false, precise = false) {
  const getAdjLeft = i => (numOfEls + (i + 1)) % numOfEls;
  const getAdjRight = i => (numOfEls + (i - 1)) % numOfEls;
  const getInFront = i => (i + numOfEls / 2) % numOfEls;
  const getCWDist = (i, j) => (j - i + numOfEls) % numOfEls;
  const getCCWDist = (i, j) => numOfEls - getCWDist(i, j);
  // Set i to 0 and calc j relative to that
  j = (numOfEls + (j - i)) % numOfEls;
  i = 0;
  const isAdjLeft = getAdjLeft(i) === j;
  const isAdjRight = getAdjRight(i) === j;
  const isNext = isAdjLeft || isAdjRight;
  const isLeft = j < getInFront(i);
  const isRight = j > getInFront(i);
  const steps = Math.min(getCWDist(i, j), getCCWDist(i, j));
  const ways = {
    [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.AdjacentLeft]: {
      possible: isAdjLeft,
      steps
    },
    [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.AdjacentRight]: {
      possible: isAdjRight,
      steps
    },
    [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.NStepsLeft]: {
      possible: isLeft || steps === numOfEls / 2,
      steps
    },
    [_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.NStepsRight]: {
      possible: isRight || steps === numOfEls / 2,
      steps
    }
  };
  // Even num of els do have diametrically opposite els
  if (numOfEls % 2 === 0) {
    ways[_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.InFront] = {
      possible: getInFront(i) === j,
      steps
    };
  }
  if (forConclusion) {
    ways[_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Next] = {
      possible: isNext,
      steps
    };
    if (!precise) {
      ways[_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Left] = {
        possible: isLeft,
        steps: -Infinity
      };
      ways[_constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumArrangements.Right] = {
        possible: isRight,
        steps: -Infinity
      };
    }
  }
  return ways;
}
;
function interpolateArrangementRelationship(relationship, settings) {
  const numWord = _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.NUMBER_WORDS[relationship.steps];
  const interpolatedWithSteps = relationship.description.replace(/# steps/, () => relationship.steps === 1 ? " adjacent and" : (numWord || relationship.steps) + " steps");
  if (settings.enabled.negation && coinFlip()) {
    // TODO: This method should return the number of negations applied
    return interpolatedWithSteps.replaceAll(/(left|right)/gi, substr => `<span class="is-negated">${substr === "left" ? "right" : "left"}</span>`);
  }
  return interpolatedWithSteps;
}
function fixBinaryInstructions(q) {
  const htmlify = rule => rule.split(", ").map(str => `<span class="subject">${str}</span>`).join(", ");
  switch (q.type) {
    case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.LinearArrangement:
      {
        return htmlify(q.rule) + " are arranged in a <b>linear</b> way.";
      }
    case _constants_question_constants__WEBPACK_IMPORTED_MODULE_0__.EnumQuestionType.CircularArrangement:
      {
        return htmlify(q.rule) + " are arranged in a <b>circular</b> way.";
      }
    default:
      {
        return "";
      }
  }
}
function buildGraph(edgeList) {
  const graph = {};
  edgeList.forEach(edge => {
    const [u, symbol, v] = edge;
    if (!graph[u]) graph[u] = {
      out: new Set(),
      in: new Set()
    };
    if (!graph[v]) graph[v] = {
      out: new Set(),
      in: new Set()
    };
    if (symbol === "→") {
      graph[u].out.add(v);
      graph[v].in.add(u);
    } else if (symbol === "←") {
      graph[v].out.add(u);
      graph[u].in.add(v);
    } else if (symbol === "↔") {
      // Bidirectional: add edges in both directions
      graph[u].out.add(v);
      graph[u].in.add(v);
      graph[v].out.add(u);
      graph[v].in.add(u);
    }
  });
  return graph;
}
// Checks if two directed graphs (given as edge lists) are isomorphic
function areGraphsIsomorphic(edgeList1, edgeList2) {
  const graph1 = buildGraph(edgeList1);
  const graph2 = buildGraph(edgeList2);
  const vertices1 = Object.keys(graph1);
  const vertices2 = Object.keys(graph2);
  // Quick check: graphs must have the same number of vertices
  if (vertices1.length !== vertices2.length) return false;
  // Quick check: compare sorted degree pairs [in-degree, out-degree]
  const degrees1 = vertices1.map(v => `${graph1[v].in.size},${graph1[v].out.size}`).sort().join(',');
  const degrees2 = vertices2.map(v => `${graph2[v].in.size},${graph2[v].out.size}`).sort().join(',');
  if (degrees1 !== degrees2) return false;
  const mapping = {}; // Mapping from graph1 vertices to graph2 vertices
  const used = new Set(); // Set of graph2 vertices that have been mapped
  // Checks the current partial mapping for consistency
  function isValidMapping() {
    for (const u of vertices1) {
      if (mapping[u]) {
        for (const v of graph1[u].out) {
          if (mapping[v]) {
            // Check that the mapped edge exists in graph2
            if (!graph2[mapping[u]].out.has(mapping[v])) {
              return false;
            }
          }
        }
      }
    }
    return true;
  }
  // Recursively tries to assign each vertex in graph1 to a vertex in graph2
  function backtrack(index) {
    if (index === vertices1.length) {
      // All vertices have been successfully mapped
      return true;
    }
    const u = vertices1[index];
    for (const v of vertices2) {
      if (!used.has(v)) {
        // Check if in-degree and out-degree match
        if (graph1[u].in.size === graph2[v].in.size && graph1[u].out.size === graph2[v].out.size) {
          mapping[u] = v;
          used.add(v);
          if (isValidMapping() && backtrack(index + 1)) {
            return true;
          }
          // Backtrack
          delete mapping[u];
          used.delete(v);
        }
      }
    }
    return false;
  }
  return backtrack(0);
}

/***/ }),

/***/ 9322:
/*!*******************************!*\
  !*** ./src/app/utils/date.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "formatTime": () => (/* binding */ formatTime),
/* harmony export */   "isoToStruct": () => (/* binding */ isoToStruct),
/* harmony export */   "structToIso": () => (/* binding */ structToIso)
/* harmony export */ });
function isoToStruct(iso) {
  if (!iso || !/\d{4}-[01]\d-[0-3]\d/.test(iso)) return null;
  const [year, month, day] = [+iso.slice(0, 4), +iso.slice(5, 7), +iso.slice(8, 10)];
  return {
    year,
    month,
    day
  };
}
function structToIso(struct) {
  if (!struct || !struct.year || !struct.month) return null;
  const yyyy = struct.year;
  const MM = (struct.month + "").padStart(2, "0");
  let dd = "01";
  if ("day" in struct) dd = (struct.day + "").padStart(2, "0");
  return yyyy + "-" + MM + "-" + dd;
}
function formatTime(ms) {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingSeconds = seconds % 60;
  const remainingMinutes = minutes % 60;
  const formattedHours = hours.toString().padStart(2, '0');
  const formattedMinutes = remainingMinutes.toString().padStart(2, '0');
  const formattedSeconds = remainingSeconds.toString().padStart(2, '0');
  return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

/***/ }),

/***/ 2875:
/*!*******************************!*\
  !*** ./src/app/utils/file.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "downloadFile": () => (/* binding */ downloadFile),
/* harmony export */   "downloadFromURL": () => (/* binding */ downloadFromURL)
/* harmony export */ });
function downloadFile(result, fileNameWithExt, customType) {
  const link = document.createElement("A");
  const file = new Blob([result], {
    type: customType || "text/plain"
  });
  link.href = URL.createObjectURL(file);
  link.download = fileNameWithExt;
  link.click();
  URL.revokeObjectURL(link.href);
}
function downloadFromURL(url) {
  const dl = document.createElement("a");
  dl.target = "_blank";
  dl.download = url;
  dl.href = url;
  dl.click();
}

/***/ })

}]);