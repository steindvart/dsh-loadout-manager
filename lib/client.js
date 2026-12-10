window.__ModuleLoader__.load({
	id: "dsh-loadout-manager",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		// \0dsh-loadout-manager-css:src/client/Loadout.module.css.mjs
		const css = ".dshlo_page_UrWSaa{--inset:clamp(24px, 4vw, 48px);box-sizing:border-box;height:100%;padding:0 var(--inset) 48px;color:var(--dsw-alias-label-primary);flex-direction:column;align-items:center;display:flex;overflow:hidden auto}@media (width<=767px){.dshlo_page_UrWSaa{--inset:20px}}.dshlo_page_UrWSaa :is(button:not(.dshlo_tab_UrWSaa),select):focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}.dshlo_head_UrWSaa{z-index:2;width:calc(100% + 2 * var(--inset));margin-inline:calc(-1 * var(--inset));box-sizing:border-box;padding:28px var(--inset) 16px;background:var(--dsw-alias-bg-base);flex:none;justify-content:center;display:flex;position:sticky;top:0}html[data-platform=darwin] .dshlo_head_UrWSaa{padding-top:calc(28px + var(--dsh-frame-top-clearance,0px))}.dshlo_headInner_UrWSaa{flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:16px;width:100%;max-width:960px;display:flex}.dshlo_heading_UrWSaa{flex:320px;min-width:0;max-width:100%}.dshlo_title_UrWSaa{margin:0;font-size:20px;font-weight:500;line-height:28px}.dshlo_intro_UrWSaa{color:var(--dsw-alias-label-secondary);margin:4px 0 0;font-size:13px;line-height:20px}.dshlo_scopeMeta_UrWSaa{min-height:18px;color:var(--dsw-alias-label-tertiary);flex-wrap:wrap;gap:0 16px;margin-top:4px;font-size:12px;line-height:18px;display:flex}.dshlo_scopeMeta_UrWSaa code{font-family:var(--ds-font-family-code);overflow-wrap:anywhere;font-size:11.5px}.dshlo_crumbs_UrWSaa{color:var(--dsw-alias-label-tertiary);align-items:center;gap:6px;margin:0 0 2px;font-size:12px;line-height:18px;display:flex}.dshlo_crumb_UrWSaa{color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer;background:0 0;border:0;padding:0}.dshlo_crumbSep_UrWSaa,.dshlo_crumbCurrent_UrWSaa{color:var(--dsw-alias-label-tertiary)}.dshlo_headTabs_UrWSaa{flex:100%;display:flex}.dshlo_toolbar_UrWSaa{flex:0 auto;align-items:center;gap:8px;min-width:0;max-width:100%;display:flex}.dshlo_select_UrWSaa{min-width:0;max-width:100%;color:var(--dsw-alias-label-secondary);display:inline-flex;position:relative}.dshlo_select_UrWSaa svg{pointer-events:none;position:absolute;top:50%;transform:translateY(-50%)}.dshlo_lead_UrWSaa{left:12px}.dshlo_chevron_UrWSaa{right:10px}.dshlo_picker_UrWSaa{box-sizing:border-box;border-radius:var(--dsw-radius-md);min-width:200px;max-width:360px;height:32px;box-shadow:inset 0 0 0 var(--dsh-hairline-width,.5px) var(--dsh-button-outline-color,var(--dsw-alias-border-l3));color:var(--dsw-alias-label-primary);font:inherit;text-overflow:ellipsis;white-space:nowrap;appearance:none;cursor:pointer;background:0 0;border:0;padding:0 30px 0 31px;font-size:13px;line-height:20px;overflow:hidden}.dshlo_picker_UrWSaa option{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-overlay)}.dshlo_picker_UrWSaa:disabled{opacity:.4;cursor:not-allowed}.dshlo_tabs_UrWSaa{--tabs-inset:2px;width:fit-content;min-width:240px;padding:var(--tabs-inset);border-radius:calc(var(--dsw-radius-md) + var(--tabs-inset));background:var(--dsw-alias-bg-module-platform);display:grid;position:relative}.dshlo_tabIndicator_UrWSaa{inset:var(--tabs-inset) auto var(--tabs-inset) var(--tabs-inset);box-sizing:border-box;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-layer-3);pointer-events:none;transition:transform .18s;position:absolute}.dshlo_tab_UrWSaa{border-radius:var(--dsw-radius-md);height:30px;color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer;background:0 0;border:0;justify-content:center;align-items:center;gap:6px;padding:0 12px;font-size:14px;line-height:20px;transition:color .18s;display:inline-flex;position:relative}.dshlo_tab_UrWSaa[aria-selected=true]{color:var(--dsw-alias-label-primary);font-weight:500}.dshlo_tab_UrWSaa:focus-visible{text-underline-offset:4px;outline:none;text-decoration:underline 1px}.dshlo_count_UrWSaa{color:var(--dsw-alias-label-tertiary);font-size:12px;font-weight:400}.dshlo_body_UrWSaa{flex:none;width:100%;max-width:960px;padding-top:16px}.dshlo_tabpanel_UrWSaa{flex-direction:column;gap:28px;display:flex}.dshlo_part_UrWSaa{flex-direction:column;gap:16px;display:flex}.dshlo_part_UrWSaa+.dshlo_part_UrWSaa{border-top:.5px solid var(--dsw-alias-border-l2);padding-top:28px}.dshlo_partHead_UrWSaa{align-items:baseline;gap:8px;display:flex}.dshlo_partTitle_UrWSaa{color:var(--dsw-alias-label-primary);margin:0;font-size:16px;font-weight:600;line-height:24px}.dshlo_group_UrWSaa{flex-direction:column;gap:8px;display:flex}.dshlo_groupHead_UrWSaa{align-items:baseline;gap:8px;padding:0 2px;display:flex}.dshlo_groupTitle_UrWSaa{color:var(--dsw-alias-label-primary);overflow-wrap:anywhere;margin:0;font-size:14px;font-weight:500;line-height:22px}.dshlo_groupCount_UrWSaa{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}.dshlo_list_UrWSaa{border:.5px solid var(--dsw-alias-settings-card-stroke);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-settings-card-fill);flex-direction:column;padding:0 16px;display:flex}.dshlo_row_UrWSaa{border-bottom:.5px solid var(--dsw-alias-border-l2);flex-direction:column;gap:8px;padding:12px 0;display:flex}.dshlo_row_UrWSaa:last-child{border-bottom:0}.dshlo_rowLine_UrWSaa{align-items:center;gap:16px;display:flex}.dshlo_rowMain_UrWSaa{flex-direction:column;flex:1;gap:2px;min-width:0;display:flex}.dshlo_name_UrWSaa{flex-wrap:wrap;align-items:center;gap:6px;font-size:13.5px;font-weight:500;line-height:20px;display:flex}.dshlo_row_UrWSaa[data-state=off] .dshlo_name_UrWSaa,.dshlo_row_UrWSaa[data-overridden=true] .dshlo_name_UrWSaa{color:var(--dsw-alias-label-secondary)}.dshlo_desc_UrWSaa{color:var(--dsw-alias-label-tertiary);-webkit-line-clamp:2;-webkit-box-orient:vertical;font-size:12px;line-height:18px;display:-webkit-box;overflow:hidden}.dshlo_mono_UrWSaa{font-family:var(--ds-font-family-code);color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere;font-size:11.5px;line-height:16px}.dshlo_version_UrWSaa{font-family:var(--ds-font-family-code);color:var(--dsw-alias-label-tertiary);font-size:11.5px;font-weight:400;line-height:16px}.dshlo_note_UrWSaa{color:var(--dsw-alias-label-secondary);margin:0 0 -12px;font-size:13px;line-height:20px}.dshlo_mcpStatus_UrWSaa{color:var(--dsw-alias-label-secondary);align-items:center;gap:6px;font-size:12px;font-weight:400;line-height:18px;display:inline-flex}.dshlo_mcpStatus_UrWSaa:before{content:\"\";background:var(--dsw-alias-state-idle-primary);border-radius:50%;width:7px;height:7px}.dshlo_mcpStatus_UrWSaa[data-tone=ok]:before{background:var(--dsw-alias-state-success-primary)}.dshlo_mcpStatus_UrWSaa[data-tone=busy]:before{background:var(--dsw-alias-state-warn-primary)}.dshlo_mcpStatus_UrWSaa[data-tone=bad]:before{background:var(--dsw-alias-state-error-primary)}.dshlo_toolList_UrWSaa{border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-3);flex-direction:column;gap:6px;margin:0;padding:8px 12px;list-style:none;display:flex}.dshlo_tool_UrWSaa{flex-direction:column;gap:1px;min-width:0;display:flex}.dshlo_toolName_UrWSaa{font-family:var(--ds-font-family-code);color:var(--dsw-alias-label-primary);font-size:12px;line-height:18px}.dshlo_toolDesc_UrWSaa{color:var(--dsw-alias-label-tertiary);-webkit-line-clamp:2;-webkit-box-orient:vertical;font-size:12px;line-height:18px;display:-webkit-box;overflow:hidden}.dshlo_probe_UrWSaa{border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-secondary);flex-direction:column;gap:4px;padding:8px 12px;font-size:13px;line-height:20px;display:flex}.dshlo_badge_UrWSaa{border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-secondary);padding:0 6px;font-size:11px;font-weight:400;line-height:16px}.dshlo_controls_UrWSaa{flex-shrink:0;align-items:center;gap:8px;display:flex}.dshlo_seg_UrWSaa{border-radius:calc(var(--dsw-radius-sm) + 2px);background:var(--dsw-alias-bg-module-platform);gap:0;padding:2px;display:inline-flex}.dshlo_seg_UrWSaa button{box-sizing:border-box;border-radius:var(--dsw-radius-sm);height:24px;color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer;background:0 0;border:.5px solid #0000;padding:0 10px;font-size:12px;line-height:18px}.dshlo_seg_UrWSaa button[aria-checked=true]{background:var(--dsw-alias-bg-layer-3);border-color:var(--dsw-alias-border-l3);color:var(--dsw-alias-label-primary);font-weight:500}.dshlo_seg_UrWSaa button:disabled{cursor:not-allowed;opacity:.4}.dshlo_switch_UrWSaa{box-sizing:border-box;background:var(--dsw-alias-border-l3);cursor:pointer;border:0;border-radius:999px;flex-shrink:0;width:36px;height:20px;padding:2px}.dshlo_switch_UrWSaa[aria-checked=true]{background:var(--dsw-alias-brand-primary)}.dshlo_switch_UrWSaa:after{content:\"\";background:var(--dsw-alias-switch-thumb);border-radius:50%;width:16px;height:16px;transition:transform .12s;display:block}.dshlo_switch_UrWSaa[aria-checked=true]:after{background:var(--dsw-alias-label-primary-foreground);transform:translate(16px)}.dshlo_switch_UrWSaa:disabled{cursor:not-allowed;opacity:.4}.dshlo_fixed_UrWSaa{border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-3);height:24px;color:var(--dsw-alias-label-secondary);white-space:nowrap;cursor:default;align-items:center;padding:0 10px;font-size:12px;line-height:18px;display:inline-flex}.dshlo_btn_UrWSaa{box-sizing:border-box;border-radius:var(--dsw-radius-sm);height:28px;color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer;background:0 0;border:0;justify-content:center;align-items:center;gap:4px;padding:0 10px;font-size:12px;line-height:18px;display:inline-flex}.dshlo_btn_UrWSaa:disabled,.dshlo_btn_UrWSaa[aria-disabled=true]{cursor:not-allowed;opacity:.4}.dshlo_btn_UrWSaa[data-tone=outline]{color:var(--dsw-alias-label-primary);box-shadow:inset 0 0 0 var(--dsh-hairline-width,.5px) var(--dsh-button-outline-color,var(--dsw-alias-border-l3))}.dshlo_btn_UrWSaa[data-tone=danger]{color:var(--dsw-alias-state-error-primary);width:28px;padding:0}.dshlo_btn_UrWSaa[data-tone=dangerText]{color:var(--dsw-alias-state-error-primary)}.dshlo_btn_UrWSaa[data-tone=icon]{border-radius:var(--dsw-radius-md);flex:none;width:32px;height:32px;padding:0}@media (hover:hover){.dshlo_tab_UrWSaa:hover{color:var(--dsw-alias-label-primary)}.dshlo_crumb_UrWSaa:hover{color:var(--dsw-alias-label-primary);text-underline-offset:2px;text-decoration:underline}.dshlo_picker_UrWSaa:not(:disabled):hover,.dshlo_btn_UrWSaa:not(:disabled):not([aria-disabled=true]):hover,.dshlo_seg_UrWSaa button:not(:disabled):not([aria-checked=true]):hover{background:var(--dsw-alias-interactive-bg-hover)}.dshlo_btn_UrWSaa[data-tone=danger]:not(:disabled):hover,.dshlo_btn_UrWSaa[data-tone=dangerText]:not([aria-disabled=true]):hover{background:var(--dsw-alias-interactive-bg-hover-danger)}}@media (prefers-reduced-motion:reduce){.dshlo_tabIndicator_UrWSaa,.dshlo_tab_UrWSaa,.dshlo_switch_UrWSaa:after{transition:none}}.dshlo_catalogMeta_UrWSaa{color:var(--dsw-alias-label-tertiary);flex-wrap:wrap;align-items:center;gap:6px;font-size:12px;line-height:18px;display:flex}.dshlo_catalogHeadAction_UrWSaa{margin-left:auto}.dshlo_catalogTools_UrWSaa,.dshlo_addRow_UrWSaa{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.dshlo_input_UrWSaa{box-sizing:border-box;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-layer-3);min-width:0;height:32px;color:var(--dsw-alias-label-primary);font:inherit;border:0;flex:240px;padding:0 10px;font-size:13px;line-height:20px}.dshlo_input_UrWSaa::placeholder{color:var(--dsw-alias-label-tertiary)}.dshlo_input_UrWSaa:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}.dshlo_tags_UrWSaa{flex-wrap:wrap;gap:4px;display:flex}.dshlo_tag_UrWSaa{border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-secondary);padding:0 6px;font-size:11px;line-height:16px}.dshlo_badge_UrWSaa[data-tone=warn]{color:var(--dsw-alias-state-warn-primary)}.dshlo_badge_UrWSaa[data-tone=info]{color:var(--dsw-alias-state-business-primary)}.dshlo_confirm_UrWSaa{color:var(--dsw-alias-label-secondary);justify-content:flex-end;align-items:center;gap:8px;font-size:13px;line-height:20px;display:flex}.dshlo_error_UrWSaa{color:var(--dsw-alias-state-error-primary);overflow-wrap:anywhere;font-size:13px;line-height:20px}.dshlo_error_UrWSaa:has(button){align-items:center;gap:10px;display:flex}.dshlo_notice_UrWSaa{color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere;align-items:center;gap:10px;font-size:13px;line-height:20px;display:flex}.dshlo_notice_UrWSaa:empty{position:absolute}.dshlo_empty_UrWSaa{color:var(--dsw-alias-label-tertiary);font-size:13px;line-height:20px}.dshlo_preview_UrWSaa{border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-3);max-height:260px;font-family:var(--ds-font-family-code);white-space:pre-wrap;overflow-wrap:anywhere;margin:0;padding:10px 12px;font-size:12px;line-height:18px;overflow:auto}.dshlo_configRow_UrWSaa{justify-content:space-between;align-items:flex-start;gap:16px;padding:12px 0;display:flex}.dshlo_configText_UrWSaa{flex-direction:column;gap:4px;min-width:0;display:flex}.dshlo_configTitle_UrWSaa{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;line-height:20px}.dshlo_configHint_UrWSaa{color:var(--dsw-alias-label-tertiary);margin:0;font-size:12px;line-height:18px}.dshlo_turnSkills_UrWSaa{min-width:0;max-width:100%;min-height:24px;color:var(--dsw-alias-label-tertiary);align-items:center;gap:6px;margin:2px 0;padding:0 6px;font-size:12px;line-height:18px;display:flex}.dshlo_turnSkillsMark_UrWSaa{flex:none;display:inline-flex}.dshlo_turnSkillsLabel_UrWSaa{flex:none;font-weight:500}.dshlo_turnSkillsItems_UrWSaa{flex-wrap:wrap;align-items:center;gap:4px;min-width:0;display:flex}.dshlo_turnSkill_UrWSaa{border-radius:var(--dsw-radius-sm);max-width:220px;color:var(--dsw-alias-label-secondary);text-overflow:ellipsis;white-space:nowrap;padding:0 6px;line-height:20px;overflow:hidden}";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=\"dsh-loadout-manager/Loadout.module.css\"]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-loadout-manager";
			tag.dataset.pluginCss = "dsh-loadout-manager/Loadout.module.css";
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var Loadout_module_css_default = {
			"addRow": "dshlo_addRow_UrWSaa",
			"badge": "dshlo_badge_UrWSaa",
			"body": "dshlo_body_UrWSaa",
			"btn": "dshlo_btn_UrWSaa",
			"catalogHeadAction": "dshlo_catalogHeadAction_UrWSaa",
			"catalogMeta": "dshlo_catalogMeta_UrWSaa",
			"catalogTools": "dshlo_catalogTools_UrWSaa",
			"chevron": "dshlo_chevron_UrWSaa",
			"configHint": "dshlo_configHint_UrWSaa",
			"configRow": "dshlo_configRow_UrWSaa",
			"configText": "dshlo_configText_UrWSaa",
			"configTitle": "dshlo_configTitle_UrWSaa",
			"confirm": "dshlo_confirm_UrWSaa",
			"controls": "dshlo_controls_UrWSaa",
			"count": "dshlo_count_UrWSaa",
			"crumb": "dshlo_crumb_UrWSaa",
			"crumbCurrent": "dshlo_crumbCurrent_UrWSaa",
			"crumbs": "dshlo_crumbs_UrWSaa",
			"crumbSep": "dshlo_crumbSep_UrWSaa",
			"desc": "dshlo_desc_UrWSaa",
			"empty": "dshlo_empty_UrWSaa",
			"error": "dshlo_error_UrWSaa",
			"fixed": "dshlo_fixed_UrWSaa",
			"group": "dshlo_group_UrWSaa",
			"groupCount": "dshlo_groupCount_UrWSaa",
			"groupHead": "dshlo_groupHead_UrWSaa",
			"groupTitle": "dshlo_groupTitle_UrWSaa",
			"head": "dshlo_head_UrWSaa",
			"heading": "dshlo_heading_UrWSaa",
			"headInner": "dshlo_headInner_UrWSaa",
			"headTabs": "dshlo_headTabs_UrWSaa",
			"input": "dshlo_input_UrWSaa",
			"intro": "dshlo_intro_UrWSaa",
			"lead": "dshlo_lead_UrWSaa",
			"list": "dshlo_list_UrWSaa",
			"mcpStatus": "dshlo_mcpStatus_UrWSaa",
			"mono": "dshlo_mono_UrWSaa",
			"name": "dshlo_name_UrWSaa",
			"note": "dshlo_note_UrWSaa",
			"notice": "dshlo_notice_UrWSaa",
			"page": "dshlo_page_UrWSaa",
			"part": "dshlo_part_UrWSaa",
			"partHead": "dshlo_partHead_UrWSaa",
			"partTitle": "dshlo_partTitle_UrWSaa",
			"picker": "dshlo_picker_UrWSaa",
			"preview": "dshlo_preview_UrWSaa",
			"probe": "dshlo_probe_UrWSaa",
			"row": "dshlo_row_UrWSaa",
			"rowLine": "dshlo_rowLine_UrWSaa",
			"rowMain": "dshlo_rowMain_UrWSaa",
			"scopeMeta": "dshlo_scopeMeta_UrWSaa",
			"seg": "dshlo_seg_UrWSaa",
			"select": "dshlo_select_UrWSaa",
			"switch": "dshlo_switch_UrWSaa",
			"tab": "dshlo_tab_UrWSaa",
			"tabIndicator": "dshlo_tabIndicator_UrWSaa",
			"tabpanel": "dshlo_tabpanel_UrWSaa",
			"tabs": "dshlo_tabs_UrWSaa",
			"tag": "dshlo_tag_UrWSaa",
			"tags": "dshlo_tags_UrWSaa",
			"title": "dshlo_title_UrWSaa",
			"tool": "dshlo_tool_UrWSaa",
			"toolbar": "dshlo_toolbar_UrWSaa",
			"toolDesc": "dshlo_toolDesc_UrWSaa",
			"toolList": "dshlo_toolList_UrWSaa",
			"toolName": "dshlo_toolName_UrWSaa",
			"turnSkill": "dshlo_turnSkill_UrWSaa",
			"turnSkills": "dshlo_turnSkills_UrWSaa",
			"turnSkillsItems": "dshlo_turnSkillsItems_UrWSaa",
			"turnSkillsLabel": "dshlo_turnSkillsLabel_UrWSaa",
			"turnSkillsMark": "dshlo_turnSkillsMark_UrWSaa",
			"version": "dshlo_version_UrWSaa"
		};
		// src/client/controls.tsx
		/** Own controls and glyphs (Harness primitives are not importable by plugins). */
		const SKILL_STATES = [
			"on",
			"manual",
			"off"
		];
		/** Three-state skill switch, styled as small SegmentedTabs. */
		function SkillStateControl({ t, value, fileManual, disabled, onChange }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: Loadout_module_css_default.seg,
				role: "radiogroup",
				"aria-label": t("skills"),
				children: SKILL_STATES.map((state) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					role: "radio",
					"aria-checked": value === state,
					title: state === "on" && fileManual ? t("fileManual") : t(`stateHint.${state}`),
					disabled: disabled || state === "on" && fileManual,
					onClick: () => {
						if (value !== state) onChange(state);
					},
					children: t(`state.${state}`)
				}, state))
			});
		}
		/** Switch with the Switch primitive's markup (`role="switch"`, `aria-checked`); `label` names it, the rule wording by default. */
		function Switch({ t, checked, disabled, label, onChange }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				role: "switch",
				className: Loadout_module_css_default.switch,
				"aria-checked": checked,
				"aria-label": label ?? (checked ? t("ruleOn") : t("ruleOff")),
				title: label,
				disabled,
				onClick: () => {
					onChange(!checked);
				}
			});
		}
		/**
		* A confirmation under a row, announced as an alert dialog named and
		* described by its question. Opening it from its row moves focus to Cancel;
		* Escape cancels.
		* While `busy` both buttons stay focusable but ignore presses, and Escape
		* does nothing. When it closes with focus inside, focus returns to the
		* control that opened it or, when that control is gone, to the row, its
		* neighbours, or what holds them.
		*/
		function Confirm({ t, message, action, busy, onCancel, onConfirm }) {
			const id = (0, react.useId)();
			const box = (0, react.useRef)(null);
			const cancel = (0, react.useRef)(null);
			const openedFrom = (0, react.useRef)(void 0);
			(0, react.useLayoutEffect)(() => {
				const node = box.current;
				if (openedFrom.current === void 0) {
					const active = document.activeElement;
					const row = node?.closest(`.${Loadout_module_css_default.row}`) ?? node?.parentElement;
					const takesFocus = active === null || active === document.body || row?.contains(active) === true;
					openedFrom.current = {
						opener: takesFocus ? active : null,
						takesFocus
					};
				}
				const { opener, takesFocus } = openedFrom.current;
				if (takesFocus) cancel.current?.focus();
				return () => {
					if (node === null || !node.contains(document.activeElement)) return;
					const places = placesAround(node);
					queueMicrotask(() => {
						returnFocus(opener, places);
					});
				};
			}, []);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: box,
				className: Loadout_module_css_default.confirm,
				role: "alertdialog",
				"aria-labelledby": id,
				"aria-describedby": id,
				onKeyDown: (event) => {
					if (event.key !== "Escape") return;
					event.stopPropagation();
					if (!busy) onCancel();
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						id,
						children: message
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						ref: cancel,
						type: "button",
						className: Loadout_module_css_default.btn,
						"data-tone": "outline",
						"aria-disabled": busy,
						onClick: () => {
							if (!busy) onCancel();
						},
						children: t("cancel")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: Loadout_module_css_default.btn,
						"data-tone": "dangerText",
						"aria-disabled": busy,
						onClick: () => {
							if (!busy) onConfirm();
						},
						children: action
					})
				]
			});
		}
		const FOCUSABLE = [
			"button:not([disabled])",
			"input:not([disabled])",
			"select:not([disabled])",
			"textarea:not([disabled])",
			"a[href]",
			"[tabindex]"
		].map((selector) => `${selector}:not([tabindex="-1"])`).join(", ");
		/** The row holding `box`, then at each level up to the plugin page its next and previous sibling and its parent, nearest first. */
		function placesAround(box) {
			const page = box.closest(`.${Loadout_module_css_default.page}`);
			const places = [];
			for (let at = box.closest(`.${Loadout_module_css_default.row}`) ?? box.parentElement; at !== null && at !== page && at !== document.body; at = at.parentElement) {
				places.push(at);
				if (at.nextElementSibling !== null) places.push(at.nextElementSibling);
				if (at.previousElementSibling !== null) places.push(at.previousElementSibling);
			}
			return places;
		}
		/** Focus `opener` if it can still take focus, else the first focusable control in the first place still on the page. */
		function returnFocus(opener, places) {
			const active = document.activeElement;
			if (active !== null && active !== document.body) return;
			if (opener?.isConnected === true && opener.matches(FOCUSABLE) && focusFirst([opener])) return;
			for (const place of places) {
				if (!place.isConnected) continue;
				if (focusFirst([...place.matches(FOCUSABLE) ? [place] : [], ...place.querySelectorAll(FOCUSABLE)])) return;
			}
		}
		/** Focus the first of `targets` that takes it: a hidden one matches `FOCUSABLE` but refuses focus. */
		function focusFirst(targets) {
			for (const target of targets) {
				target.focus();
				if (document.activeElement === target) return true;
			}
			return false;
		}
		const iconProps = {
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 1.3,
			strokeLinecap: "round",
			strokeLinejoin: "round",
			"aria-hidden": true
		};
		function TrashIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: 14,
				height: 14,
				viewBox: "0 0 16 16",
				...iconProps,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.5 4.5h11M6.5 4.5V3h3v1.5M4 4.5l.7 8.6a1 1 0 0 0 1 .9h4.6a1 1 0 0 0 1-.9l.7-8.6M6.7 7v4.5M9.3 7v4.5" })
			});
		}
		/** Globe for the global scope, folder for a workspace. */
		function ScopeIcon({ global }) {
			return global ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: Loadout_module_css_default.lead,
				width: 13,
				height: 13,
				viewBox: "0 0 16 16",
				...iconProps,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: 8,
					cy: 8,
					r: 6
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2 8h12M8 2c1.7 1.8 2.5 3.8 2.5 6S9.7 12.2 8 14M8 2C6.3 3.8 5.5 5.8 5.5 8s.8 4.2 2.5 6" })]
			}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: Loadout_module_css_default.lead,
				width: 13,
				height: 13,
				viewBox: "0 0 16 16",
				...iconProps,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2 4.5A1.5 1.5 0 0 1 3.5 3h3l1.5 1.5h4.5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7Z" })
			});
		}
		/** Gear for the plugin settings button, on the same 16px grid and stroke as the other glyphs. */
		function GearIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: 16,
				height: 16,
				viewBox: "0 0 16 16",
				...iconProps,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6.57 3.31 7 1.68h2l.43 1.63.87.36 1.46-.85 1.42 1.42-.85 1.46.36.87 1.63.43v2l-1.63.43-.36.87.85 1.46-1.42 1.42-1.46-.85-.87.36L9 14.32H7l-.43-1.63-.87-.36-1.46.85-1.42-1.42.85-1.46-.36-.87L1.68 9V7l1.63-.43.36-.87-.85-1.46 1.42-1.42 1.46.85.87-.36Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: 8,
					cy: 8,
					r: 2
				})]
			});
		}
		function ChevronIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: Loadout_module_css_default.chevron,
				width: 12,
				height: 12,
				viewBox: "0 0 12 12",
				...iconProps,
				strokeWidth: 1.4,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3 4.5 6 7.5l3-3" })
			});
		}
		/** The sidebar entry glyph: three sliders set to on, manual, and off, matching the plugin icon. */
		function LoadoutIcon({ size = 16 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				...iconProps,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.5 4h6.3M12.2 4h1.3M2.5 8h3.3M9.2 8h4.3M6.2 12h7.3" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: 10.5,
						cy: 4,
						r: 1.7
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: 7.5,
						cy: 8,
						r: 1.7
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: 4.5,
						cy: 12,
						r: 1.7
					})
				]
			});
		}
		// src/shared/identity.ts
		/** Full package name, e.g. `dsh-loadout-manager`. */
		const PLUGIN_NAME = "dsh-loadout-manager";
		/** Short slug, e.g. `loadout`; the dev clone uses `loadout-dev`. */
		const PLUGIN_SLUG = "loadout";
		/** Absolute route prefix for the Host Fetch routes. */
		const ROUTE_PREFIX = `/api/${PLUGIN_NAME}/`;
		// src/shared/api.ts
		/**
		* Wire contract between the Host and the Loadout Manager page: the Fetch routes
		* `POST /api/dsh-loadout-manager/<op>`, their request bodies, and the views they
		* return. Both halves import these types, so a change to one side that the
		* other does not follow fails `npm run typecheck`. The only value here is
		* `routePath`, derived from the shared plugin identity; everything else is a
		* type, so the client bundle stays free of Host code.
		*/
		/** Absolute route path of an operation. */
		const routePath = (op) => `${ROUTE_PREFIX}${op}`;
		// src/client/api.ts
		/** A failed operation: the Host's message plus its stable code. */
		var CallError = class extends Error {
			code;
			constructor(code, message) {
				super(message);
				this.code = code;
			}
		};
		/**
		* POST one operation. The URL is relative to the document base without a
		* leading slash, so it also works behind a reverse-proxy prefix and in the
		* Desktop shell.
		* @throws with the Host's message when the operation fails
		*/
		async function call(op, body) {
			const response = await fetch(new URL(routePath(op).slice(1), document.baseURI), {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(body)
			});
			let data;
			try {
				data = await response.json();
			} catch {
				throw new Error(`HTTP ${response.status}`);
			}
			if (!data.ok) throw new CallError(data.error.code, data.error.message);
			return data.value;
		}
		function messageOf(error) {
			return error instanceof Error ? error.message : String(error);
		}
		/** `localStorage` that never throws: without storage the choice lasts for this page only. */
		const stored = {
			read(key) {
				try {
					return window.localStorage.getItem(key) ?? void 0;
				} catch {
					return;
				}
			},
			write(key, value) {
				try {
					window.localStorage.setItem(key, value);
				} catch {}
			}
		};
		// src/client/turn-skills-setting.ts
		/**
		* Whether the Turn skills line shows under each turn. A view preference of
		* this browser, kept in `localStorage` next to the page's other choices; on by
		* default. Other tabs follow through the `storage` event.
		*/
		const KEY = "dsh-loadout-manager.turnSkills";
		const listeners = /* @__PURE__ */ new Set();
		let watching = false;
		function onStorage(event) {
			if (event.key === KEY) notify();
		}
		function notify() {
			for (const listener of [...listeners]) listener();
		}
		const turnSkillsSetting = {
			getSnapshot() {
				return stored.read(KEY) !== "off";
			},
			subscribe(listener) {
				listeners.add(listener);
				if (!watching) {
					window.addEventListener("storage", onStorage);
					watching = true;
				}
				return () => {
					listeners.delete(listener);
					if (listeners.size === 0 && watching) {
						window.removeEventListener("storage", onStorage);
						watching = false;
					}
				};
			},
			set(shown) {
				stored.write(KEY, shown ? "on" : "off");
				notify();
			}
		};
		/** Whether the Turn skills line shows; re-renders when the switch changes. */
		function useTurnSkillsShown() {
			return (0, react.useSyncExternalStore)(turnSkillsSetting.subscribe, turnSkillsSetting.getSnapshot);
		}
		// src/client/config-page.tsx
		/**
		* The plugin's configuration page on the Plugins page. One live switch turns
		* the periodic artifact auto-update on and off: the page owns that value and
		* the write action, so this view only reads the snapshot it is handed and
		* mutates the one volatile field; no Host route is involved. The other shows
		* or hides the Turn skills line, a preference of this browser.
		*/
		function LoadoutConfigPage(props) {
			const { t } = props;
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(void 0);
			const turnSkills = useTurnSkillsShown();
			if (props.view === "summary") return t("config.autoUpdate.title");
			const form = props.form;
			const checked = form?.state.value?.autoUpdate === true;
			const disabled = form === void 0 || form.state.status !== "ready" || !form.state.writable || busy;
			const toggle = async (next) => {
				if (form === void 0) return;
				setBusy(true);
				setError(void 0);
				try {
					if (!await form.mutate([{
						op: "set",
						path: ["autoUpdate"],
						value: next
					}], form.state.revision)) setError(t("config.saveFailed"));
				} catch (failure) {
					setError(messageOf(failure));
				} finally {
					setBusy(false);
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Loadout_module_css_default.configRow,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Loadout_module_css_default.configText,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Loadout_module_css_default.configTitle,
							children: t("config.autoUpdate.title")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Loadout_module_css_default.configHint,
							children: t("config.autoUpdate.hint")
						}),
						error !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Loadout_module_css_default.error,
							role: "alert",
							children: error
						}) : null
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
					t,
					checked,
					disabled,
					label: t("config.autoUpdate.title"),
					onChange: (next) => {
						toggle(next);
					}
				})]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Loadout_module_css_default.configRow,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Loadout_module_css_default.configText,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Loadout_module_css_default.configTitle,
						children: t("config.turnSkills.title")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: Loadout_module_css_default.configHint,
						children: t("config.turnSkills.hint")
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
					t,
					checked: turnSkills,
					disabled: false,
					label: t("config.turnSkills.title"),
					onChange: (next) => {
						turnSkillsSetting.set(next);
					}
				})]
			})] });
		}
		// src/client/catalog.tsx
		/**
		* The Catalog subpage: configured indexes, their entries, and
		* install/update/remove actions. It refreshes stale sources when it opens and
		* then works from the Host cache; installing is always an explicit user action.
		*/
		function CatalogPanel({ t, scope, onChanged }) {
			const [view, setView] = (0, react.useState)(void 0);
			const [error, setError] = (0, react.useState)(void 0);
			const [loading, setLoading] = (0, react.useState)(true);
			const [sourceBusy, setSourceBusy] = (0, react.useState)(void 0);
			/** Busy rows by entry key, each with the token of the action that holds it. */
			const [actionBusy, setActionBusy] = (0, react.useState)({});
			const lastAction = (0, react.useRef)(0);
			const [rowError, setRowError] = (0, react.useState)({});
			const [rowNote, setRowNote] = (0, react.useState)({});
			const [confirmKey, setConfirmKey] = (0, react.useState)(void 0);
			const [removeConfirmKey, setRemoveConfirmKey] = (0, react.useState)(void 0);
			const [removingSource, setRemovingSource] = (0, react.useState)(void 0);
			const [query, setQuery] = (0, react.useState)("");
			const [draft, setDraft] = (0, react.useState)("");
			const [adding, setAdding] = (0, react.useState)(false);
			const [updatingAll, setUpdatingAll] = (0, react.useState)(false);
			const [updateAllResult, setUpdateAllResult] = (0, react.useState)(void 0);
			const updateAllButton = (0, react.useRef)(null);
			const updateAllStatus = (0, react.useRef)(null);
			/** Update all held focus when its run ended; its result takes focus if the button is gone. */
			const focusUpdateAllStatus = (0, react.useRef)(false);
			const target = (0, react.useCallback)(() => scope.workspacePath === void 0 ? {} : { workspacePath: scope.workspacePath }, [scope.workspacePath]);
			const load = (0, react.useCallback)(async (ifStale) => {
				setLoading(true);
				setError(void 0);
				try {
					setView(await call("index-refresh", {
						...target(),
						ifStale
					}));
				} catch (failure) {
					setError(messageOf(failure));
				} finally {
					setLoading(false);
				}
			}, [target]);
			(0, react.useEffect)(() => {
				load(true);
			}, [load]);
			(0, react.useEffect)(() => {
				if (!focusUpdateAllStatus.current) return;
				focusUpdateAllStatus.current = false;
				if (updateAllButton.current === null) updateAllStatus.current?.focus();
			}, [updateAllResult]);
			const refreshSource = async (source) => {
				setSourceBusy(source ?? "*");
				setError(void 0);
				try {
					setView(await call("index-refresh", {
						...target(),
						...source !== void 0 ? { source } : {}
					}));
				} catch (failure) {
					setError(messageOf(failure));
				} finally {
					setSourceBusy(void 0);
				}
			};
			const addSource = async (event) => {
				event.preventDefault();
				if (draft.trim() === "" || adding) return;
				setAdding(true);
				setError(void 0);
				try {
					setView(await call("index-add-source", {
						...target(),
						source: draft.trim()
					}));
					setDraft("");
				} catch (failure) {
					setError(messageOf(failure));
				} finally {
					setAdding(false);
				}
			};
			const removeSource = async (source) => {
				setSourceBusy(source);
				setError(void 0);
				try {
					setView(await call("index-remove-source", {
						...target(),
						source
					}));
					setRemovingSource(void 0);
				} catch (failure) {
					setError(messageOf(failure));
				} finally {
					setSourceBusy(void 0);
				}
			};
			/**
			* Mark the row `key` busy and return the function that frees it. The row is
			* freed only while this action still holds it, so a newer action in the
			* same row, started during this one's reload, stays busy.
			*/
			const startAction = (key) => {
				const token = ++lastAction.current;
				setActionBusy((rest) => ({
					...rest,
					[key]: token
				}));
				return () => {
					setActionBusy((rest) => rest[key] === token ? without(rest, key) : rest);
				};
			};
			const install = async (entry, force) => {
				const key = entryKey$1(entry);
				setRemoveConfirmKey(void 0);
				const free = startAction(key);
				setRowError((rest) => without(rest, key));
				try {
					const result = await call("index-install", {
						...target(),
						source: entry.source,
						kind: entry.kind,
						name: entry.name,
						force
					});
					if (result.note !== void 0) setRowNote((rest) => ({
						...rest,
						[key]: result.note
					}));
					else setRowNote((rest) => without(rest, key));
					setView(await call("index-state", target()));
					setConfirmKey(void 0);
					free();
					await onChanged();
				} catch (failure) {
					if (isReplaceError(failure)) {
						setView(await call("index-state", target()));
						setConfirmKey(key);
					} else setRowError((rest) => ({
						...rest,
						[key]: messageOf(failure)
					}));
				} finally {
					free();
				}
			};
			/**
			* Update every entry of the current level that has an update, one at a time
			* through the same install call as the row's Update button, so each row
			* shows its own busy state and error. As in the Host's auto-update pass,
			* copies with local changes or from another index are skipped: each keeps
			* its row's confirmation.
			*/
			const updateAll = async () => {
				const pending = (view?.entries ?? []).filter((entry) => hasUpdate(entry, scope.level) && actionBusy[entryKey$1(entry)] === void 0);
				setUpdatingAll(true);
				setUpdateAllResult(void 0);
				let updated = 0;
				let skipped = 0;
				try {
					for (const entry of pending) {
						const here = entry.installs.find((install) => install.level === scope.level);
						if (here?.modified === true || here?.foreign === true) {
							skipped += 1;
							continue;
						}
						const key = entryKey$1(entry);
						const free = startAction(key);
						setRowError((rest) => without(rest, key));
						try {
							const result = await call("index-install", {
								...target(),
								source: entry.source,
								kind: entry.kind,
								name: entry.name,
								force: false
							});
							if (result.note !== void 0) setRowNote((rest) => ({
								...rest,
								[key]: result.note
							}));
							else setRowNote((rest) => without(rest, key));
							updated += 1;
						} catch (failure) {
							skipped += 1;
							if (!isReplaceError(failure)) setRowError((rest) => ({
								...rest,
								[key]: messageOf(failure)
							}));
						}
						try {
							setView(await call("index-state", target()));
						} catch {} finally {
							free();
						}
					}
				} finally {
					focusUpdateAllStatus.current = document.activeElement !== null && document.activeElement === updateAllButton.current;
					setUpdatingAll(false);
					setUpdateAllResult({
						updated,
						skipped
					});
				}
				if (updated > 0) await onChanged();
			};
			const remove = async (entry, path) => {
				const key = entryKey$1(entry);
				const free = startAction(key);
				setRowError((rest) => without(rest, key));
				try {
					const { movedTo } = await call("remove", {
						...target(),
						path
					});
					if (movedTo !== void 0) setRowNote((rest) => ({
						...rest,
						[key]: t("movedToDshTrash", {
							name: entry.name,
							path: movedTo
						})
					}));
					else setRowNote((rest) => without(rest, key));
					setView(await call("index-state", target()));
					setRemoveConfirmKey(void 0);
					setConfirmKey(void 0);
					free();
					await onChanged();
				} catch (failure) {
					setRowError((rest) => ({
						...rest,
						[key]: messageOf(failure)
					}));
				} finally {
					free();
				}
			};
			const sources = view?.sources ?? [];
			const sourceTitles = new Map(sources.map((source) => [source.source, sourceTitle(source)]));
			const entries = filterEntries(view?.entries ?? [], query);
			const groups = groupBySource(entries);
			const currentLevel = scope.level;
			const updateCount = (view?.entries ?? []).filter((entry) => hasUpdate(entry, currentLevel)).length;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Loadout_module_css_default.tabpanel,
				children: [
					error !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Loadout_module_css_default.error,
						role: "alert",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: error }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: Loadout_module_css_default.btn,
							"data-tone": "outline",
							onClick: () => {
								refreshSource();
							},
							children: t("retry")
						})]
					}) : null,
					view?.sourcesError !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Loadout_module_css_default.error,
						role: "alert",
						children: view.sourcesError
					}) : null,
					view?.installsError !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Loadout_module_css_default.error,
						role: "alert",
						children: view.installsError
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: Loadout_module_css_default.part,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Loadout_module_css_default.partHead,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
										className: Loadout_module_css_default.partTitle,
										children: t("catalogSources")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Loadout_module_css_default.groupCount,
										children: sources.length
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: `${Loadout_module_css_default.btn} ${Loadout_module_css_default.catalogHeadAction}`,
										"data-tone": "outline",
										disabled: sources.length === 0 || sourceBusy !== void 0,
										title: t("catalogRefreshAll"),
										onClick: () => {
											refreshSource();
										},
										children: t("catalogRefreshAll")
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: Loadout_module_css_default.note,
								children: t("catalogSourcesNote")
							}),
							view !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Loadout_module_css_default.mono,
								children: t("catalogSourcesFile", { path: view.sourcesPath })
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Loadout_module_css_default.list,
								children: sources.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.empty,
									role: loading ? "status" : void 0,
									children: loading && view === void 0 ? t("catalogLoading") : t("catalogNoSources")
								}) : sources.map((source) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Loadout_module_css_default.row,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Loadout_module_css_default.rowLine,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: Loadout_module_css_default.rowMain,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: Loadout_module_css_default.name,
													children: [sourceTitle(source), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: Loadout_module_css_default.badge,
														children: t(source.kind === "git" ? "catalogSource.git" : source.kind === "http" ? "catalogSource.http" : "catalogSource.local")
													})]
												}),
												source.description !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: Loadout_module_css_default.desc,
													title: source.description,
													children: source.description
												}) : null,
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: Loadout_module_css_default.mono,
													children: source.source
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: Loadout_module_css_default.catalogMeta,
													children: [source.fetchedAt === void 0 ? source.error === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("catalogNeverRead") }) : null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("catalogFetched", { time: formatTime(source.fetchedAt) }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("catalogItems", { count: source.itemCount }) })]
												}),
												source.error !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: Loadout_module_css_default.error,
													role: "alert",
													children: source.error
												}) : null
											]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: Loadout_module_css_default.controls,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: Loadout_module_css_default.btn,
												"data-tone": "outline",
												disabled: sourceBusy !== void 0,
												onClick: () => {
													refreshSource(source.source);
												},
												children: sourceBusy === source.source ? t("loading") : t("catalogRefresh")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: Loadout_module_css_default.btn,
												"data-tone": "danger",
												"aria-label": t("catalogRemove"),
												title: t("catalogRemove"),
												disabled: sourceBusy !== void 0,
												onClick: () => {
													setRemovingSource(source.source);
												},
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TrashIcon, {})
											})]
										})]
									}), removingSource === source.source ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Confirm, {
										t,
										message: t("catalogRemoveConfirm"),
										action: t("catalogRemove"),
										busy: sourceBusy !== void 0,
										onCancel: () => {
											setRemovingSource(void 0);
										},
										onConfirm: () => {
											removeSource(source.source);
										}
									}) : null]
								}, source.source))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
								className: Loadout_module_css_default.addRow,
								onSubmit: (event) => {
									addSource(event);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: Loadout_module_css_default.input,
									type: "text",
									value: draft,
									"aria-label": t("catalogAdd"),
									placeholder: t("catalogPlaceholder"),
									spellCheck: false,
									onChange: (event) => {
										setDraft(event.target.value);
									}
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "submit",
									className: Loadout_module_css_default.btn,
									"data-tone": "outline",
									disabled: adding || draft.trim() === "",
									children: adding ? t("loading") : t("catalogAdd")
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: Loadout_module_css_default.part,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Loadout_module_css_default.partHead,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
										className: Loadout_module_css_default.partTitle,
										children: t("catalogAvailable")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Loadout_module_css_default.groupCount,
										children: entries.length
									}),
									updateCount > 0 || updatingAll ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										ref: updateAllButton,
										type: "button",
										className: `${Loadout_module_css_default.btn} ${Loadout_module_css_default.catalogHeadAction}`,
										"data-tone": "outline",
										"aria-disabled": updatingAll,
										onClick: () => {
											if (!updatingAll) updateAll();
										},
										children: updatingAll ? t("catalogUpdatingAll") : t("catalogUpdateAll", { count: updateCount })
									}) : null
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: Loadout_module_css_default.note,
								children: t("catalogScopeNote")
							}),
							updateAllResult !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								ref: updateAllStatus,
								className: Loadout_module_css_default.note,
								role: "status",
								tabIndex: -1,
								children: updateAllResult.skipped > 0 ? t("catalogUpdateAllDoneSkipped", updateAllResult) : t("catalogUpdateAllDone", updateAllResult)
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Loadout_module_css_default.catalogTools,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: Loadout_module_css_default.input,
									type: "search",
									value: query,
									"aria-label": t("catalogSearch"),
									placeholder: t("catalogSearch"),
									onChange: (event) => {
										setQuery(event.target.value);
									}
								})
							}),
							loading && view === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Loadout_module_css_default.empty,
								role: "status",
								children: t("catalogLoading")
							}) : null,
							entries.length === 0 && sources.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Loadout_module_css_default.empty,
								children: query.trim() !== "" ? t("catalogNoMatches") : t("catalogEmpty")
							}) : [...groups].map(([source, items]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: Loadout_module_css_default.group,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Loadout_module_css_default.groupHead,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
										className: Loadout_module_css_default.groupTitle,
										children: sourceTitles.get(source) ?? source
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Loadout_module_css_default.groupCount,
										children: items.length
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.list,
									children: items.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EntryRow, {
										t,
										entry,
										level: currentLevel,
										sourceName: (id) => sourceTitles.get(id) ?? id,
										busy: actionBusy[entryKey$1(entry)] !== void 0,
										confirming: confirmKey === entryKey$1(entry),
										confirmingRemove: removeConfirmKey === entryKey$1(entry),
										error: rowError[entryKey$1(entry)],
										note: rowNote[entryKey$1(entry)],
										onInstall: (force) => {
											install(entry, force);
										},
										onConfirm: () => {
											setConfirmKey(entryKey$1(entry));
											setRemoveConfirmKey(void 0);
										},
										onCancel: () => {
											setConfirmKey(void 0);
										},
										onRemove: () => {
											const install = entry.installs.find((item) => item.level === currentLevel);
											if (install !== void 0) remove(entry, install.path);
										},
										onRemoveConfirm: () => {
											setRemoveConfirmKey(entryKey$1(entry));
											setConfirmKey(void 0);
										},
										onRemoveCancel: () => {
											setRemoveConfirmKey(void 0);
										}
									}, entryKey$1(entry)))
								})]
							}, source))
						]
					})
				]
			});
		}
		function EntryRow({ t, entry, level, sourceName, busy, confirming, confirmingRemove, error, note, onInstall, onConfirm, onCancel, onRemove, onRemoveConfirm, onRemoveCancel }) {
			const here = entry.installs.find((install) => install.level === level);
			const foreign = here?.foreign === true;
			const unmanaged = here?.unmanaged === true;
			const update = here?.updateAvailable === true;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Loadout_module_css_default.row,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Loadout_module_css_default.rowLine,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Loadout_module_css_default.rowMain,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Loadout_module_css_default.name,
									children: [
										entry.name,
										entry.version !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Loadout_module_css_default.version,
											title: t("version", { version: entry.version }),
											children: versionTag$1(entry.version)
										}) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Loadout_module_css_default.badge,
											children: t(entry.kind === "skill" ? "catalogKind.skill" : "catalogKind.rule")
										})
									]
								}),
								entry.description !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.desc,
									title: entry.description,
									children: entry.description
								}) : null,
								entry.tags.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.tags,
									children: entry.tags.map((tag) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Loadout_module_css_default.tag,
										children: tag
									}, tag))
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.catalogMeta,
									children: entry.installs.map((install) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: Loadout_module_css_default.badge,
										"data-tone": install.foreign || install.unmanaged || install.modified ? "warn" : install.updateAvailable ? "info" : void 0,
										children: [installLabel(t, install, sourceName), install.version !== void 0 ? ` · ${versionTag$1(install.version)}` : ""]
									}, install.level))
								}),
								error !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.error,
									role: "alert",
									children: error
								}) : null,
								note !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.mono,
									children: note
								}) : null
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Loadout_module_css_default.controls,
							children: [foreign || unmanaged ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: Loadout_module_css_default.btn,
								"data-tone": "outline",
								disabled: busy,
								onClick: onConfirm,
								children: busy ? t("loading") : t("catalogReplaceCopy")
							}) : update ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: Loadout_module_css_default.btn,
								"data-tone": "outline",
								disabled: busy,
								onClick: () => {
									if (here?.modified === true) onConfirm();
									else onInstall(false);
								},
								children: busy ? t("loading") : t("catalogUpdate")
							}) : here === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: Loadout_module_css_default.btn,
								"data-tone": "outline",
								disabled: busy,
								onClick: () => {
									onInstall(false);
								},
								children: busy ? t("loading") : t("catalogInstall")
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Loadout_module_css_default.fixed,
								children: t("catalogInstalled")
							}), here === void 0 || unmanaged ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: Loadout_module_css_default.btn,
								"data-tone": "danger",
								"aria-label": t("delete"),
								title: t("delete"),
								disabled: busy,
								onClick: onRemoveConfirm,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TrashIcon, {})
							})]
						})]
					}),
					confirming ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Confirm, {
						t,
						message: replaceMessage(t, here, sourceName),
						action: foreign || unmanaged ? t("catalogReplaceCopy") : t("catalogReplace"),
						busy,
						onCancel,
						onConfirm: () => {
							onInstall(true);
						}
					}) : null,
					confirmingRemove ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Confirm, {
						t,
						message: t("confirmDelete"),
						action: t("confirm"),
						busy,
						onCancel: onRemoveCancel,
						onConfirm: onRemove
					}) : null
				]
			});
		}
		/** Host error codes that mean "confirm to replace the copy holding this name". */
		const REPLACE_CODES = [
			"/modified",
			"/unmanaged",
			"/conflict"
		];
		function isReplaceError(failure) {
			return failure instanceof CallError && REPLACE_CODES.some((code) => failure.code.endsWith(code));
		}
		/** The entry has a copy at `level` whose source has newer content. */
		function hasUpdate(entry, level) {
			return entry.installs.some((install) => install.level === level && install.updateAvailable);
		}
		function installLabel(t, install, sourceName) {
			if (install.unmanaged) return t("catalogUnmanaged");
			if (install.foreign) return t("catalogForeign", { source: sourceName(install.installedFrom ?? "") });
			if (install.modified) return t("catalogModified");
			if (install.updateAvailable) return t("catalogUpdateAvailable");
			return install.level === "global" ? t("catalogInstalledGlobal") : t("catalogInstalledProject");
		}
		function replaceMessage(t, here, sourceName) {
			if (here?.unmanaged === true) return t("catalogUnmanagedConfirm", { path: here.path });
			if (here?.foreign === true) return t("catalogForeignConfirm", { source: sourceName(here.installedFrom ?? "") });
			return t("catalogModifiedConfirm");
		}
		function filterEntries(entries, query) {
			const text = query.trim().toLowerCase();
			if (text === "") return [...entries];
			const words = text.split(/\s+/);
			return entries.filter((entry) => {
				const haystack = [
					entry.name,
					entry.description ?? "",
					...entry.tags
				].join("\n").toLowerCase();
				return words.every((word) => haystack.includes(word));
			});
		}
		function groupBySource(entries) {
			const groups = /* @__PURE__ */ new Map();
			for (const entry of entries) groups.set(entry.source, [...groups.get(entry.source) ?? [], entry]);
			return groups;
		}
		function entryKey$1(entry) {
			return `${entry.source}\u0000${entry.kind}\u0000${entry.name}`;
		}
		function sourceTitle(source) {
			return source.title ?? source.source;
		}
		function formatTime(ms) {
			try {
				return new Date(ms).toLocaleString();
			} catch {
				return new Date(ms).toISOString();
			}
		}
		function versionTag$1(version) {
			return /^\d/.test(version) ? `v${version}` : version;
		}
		function without(record, key) {
			const next = { ...record };
			delete next[key];
			return next;
		}
		// src/client/mcp.tsx
		/** One MCP server row: status, switch, tools, check, and restart. */
		function toneOf(status) {
			switch (status.state) {
				case "connected": return "ok";
				case "connecting":
				case "reconnecting": return "busy";
				case "failed":
				case "waiting-credentials": return "bad";
				case "closed":
				case "disabled": return "idle";
			}
		}
		function statusLabel(t, status) {
			switch (status.state) {
				case "connected": return t("mcpState.connected", { count: status.toolCount });
				case "reconnecting": return t("mcpState.reconnecting", {
					attempt: status.attempt,
					max: status.maxAttempts
				});
				default: return t(`mcpState.${status.state}`);
			}
		}
		/** Servers still settling: the page re-reads them until they connect or fail. */
		function isSettling(server) {
			return server.enabled && (server.status.state === "connecting" || server.status.state === "reconnecting");
		}
		function McpRow({ t, scope, locked, reload, server }) {
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(void 0);
			const [showTools, setShowTools] = (0, react.useState)(false);
			const [probe, setProbe] = (0, react.useState)(void 0);
			const project = scope.level === "project";
			const { status } = server;
			const statusError = "error" in status ? status.error : void 0;
			const run = async (operation) => {
				setBusy(true);
				setError(void 0);
				try {
					await operation();
					await reload();
				} catch (failure) {
					setError(messageOf(failure));
				} finally {
					setBusy(false);
				}
			};
			const onProbe = async () => {
				setProbe("running");
				setError(void 0);
				try {
					setProbe(await call("mcp-probe", { name: server.name }));
				} catch (failure) {
					setProbe(void 0);
					setError(messageOf(failure));
				}
			};
			const checked = project ? server.hidden !== true : server.enabled;
			const switchable = project || server.source === "profile";
			const target = scope.workspacePath === void 0 ? {} : { workspacePath: scope.workspacePath };
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Loadout_module_css_default.row,
				"data-state": checked && server.enabled ? "on" : "off",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Loadout_module_css_default.rowLine,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Loadout_module_css_default.rowMain,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Loadout_module_css_default.name,
									children: [
										server.name,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Loadout_module_css_default.mcpStatus,
											"data-tone": toneOf(status),
											children: statusLabel(t, status)
										}),
										server.transport !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Loadout_module_css_default.badge,
											children: server.transport
										}) : null
									]
								}),
								server.endpoint !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.mono,
									title: server.endpoint,
									children: server.endpoint
								}) : null,
								server.source === "plugin" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.desc,
									children: t("mcpPluginOwned")
								}) : null,
								project && !server.enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.desc,
									children: t("mcpOffGlobally")
								}) : null,
								statusError !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.error,
									children: statusError
								}) : null
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Loadout_module_css_default.controls,
							children: [
								server.tools.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: Loadout_module_css_default.btn,
									"aria-expanded": showTools,
									onClick: () => {
										setShowTools(!showTools);
									},
									children: t("mcpTools", { count: server.tools.length })
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: Loadout_module_css_default.btn,
									disabled: probe === "running",
									onClick: () => {
										onProbe();
									},
									children: probe === "running" ? t("mcpProbing") : t("mcpProbe")
								}),
								!project && server.enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: Loadout_module_css_default.btn,
									disabled: busy,
									onClick: () => {
										run(() => call("mcp-restart", { name: server.name }));
									},
									children: t("mcpRestart")
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
									t,
									checked,
									label: project ? checked ? t("mcpUsedHere") : t("mcpHiddenHere") : checked ? t("mcpServerOn") : t("mcpServerOff"),
									disabled: busy || locked || !switchable,
									onChange: (enabled) => {
										run(() => call("mcp-set", {
											...target,
											name: server.name,
											enabled
										}));
									}
								})
							]
						})]
					}),
					error !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Loadout_module_css_default.error,
						role: "alert",
						children: error
					}) : null,
					showTools ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
						className: Loadout_module_css_default.toolList,
						children: server.tools.map((tool) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
							className: Loadout_module_css_default.tool,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Loadout_module_css_default.toolName,
								children: tool.title
							}), tool.description !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Loadout_module_css_default.toolDesc,
								title: tool.description,
								children: tool.description
							}) : null]
						}, tool.name))
					}) : null,
					probe !== void 0 && probe !== "running" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ProbeResult, {
						t,
						probe
					}) : null
				]
			});
		}
		function ProbeResult({ t, probe }) {
			if (!probe.ok) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: Loadout_module_css_default.error,
				role: "status",
				children: t("mcpProbeFailed", {
					stage: probe.stage,
					message: probe.message
				})
			});
			const server = [probe.serverName, probe.serverVersion].filter(Boolean).join(" ") || t("mcpProbeServer");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Loadout_module_css_default.probe,
				role: "status",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: t("mcpProbeOk", {
						server,
						ms: probe.durationMs,
						count: probe.tools.length
					}) }),
					probe.tools.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Loadout_module_css_default.mono,
						children: probe.tools.join(", ")
					}) : null,
					probe.truncated ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Loadout_module_css_default.empty,
						children: t("mcpProbeTruncated")
					}) : null
				]
			});
		}
		// src/client/items.tsx
		/** Tabs, rows, and grouped sections of the Loadout Manager page. */
		/**
		* Tabs. Each lists sections built from the Host state; the instructions tab
		* shows AGENTS.md files before rules, the order they take in the agent's
		* context. A new kind is one more entry here and one more list in the
		* shared contract.
		*/
		const KINDS = [
			{
				id: "skills",
				label: "skills",
				sections: (t, group) => [{
					kind: "skill",
					items: group.skills,
					empty: t("noSkills")
				}]
			},
			{
				id: "rules",
				label: "instructionsTab",
				sections: (t, group, { level, rulesHint }) => [{
					kind: "instruction",
					title: t("instructionFiles"),
					items: group.instructions,
					empty: t(level === "global" ? "noGlobalInstructions" : "noProjectInstructions")
				}, {
					kind: "rule",
					title: t("rules"),
					items: group.rules,
					empty: t("noRules", { path: rulesHint })
				}]
			},
			{
				id: "mcp",
				label: "mcpTab",
				sections: (t, group, { level, loadoutPath }) => [{
					kind: "mcp",
					items: group.mcp ?? [],
					note: level === "global" ? t("mcpNoteGlobal") : t("mcpNoteProject", { path: loadoutPath }),
					empty: group.mcp === void 0 ? t("mcpUnavailable") : t("noMcp")
				}]
			}
		];
		function countOf(kind, group) {
			return kind.sections((key) => key, group, {
				level: "global",
				rulesHint: "",
				loadoutPath: ""
			}).reduce((sum, section) => sum + section.items.length, 0);
		}
		function Tabs({ t, value, counts, onChange }) {
			const index = Math.max(0, KINDS.findIndex((kind) => kind.id === value));
			const onKeyDown = (event, at) => {
				const last = KINDS.length - 1;
				const next = {
					ArrowLeft: at === 0 ? last : at - 1,
					ArrowRight: at === last ? 0 : at + 1,
					Home: 0,
					End: last
				}[event.key];
				const target = next === void 0 ? void 0 : KINDS[next];
				if (next === void 0 || target === void 0) return;
				event.preventDefault();
				event.currentTarget.parentElement?.querySelectorAll("[role=\"tab\"]").item(next).focus();
				onChange(target.id);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Loadout_module_css_default.tabs,
				role: "tablist",
				"aria-label": t("tabs"),
				style: { gridTemplateColumns: `repeat(${KINDS.length}, minmax(0, 1fr))` },
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: Loadout_module_css_default.tabIndicator,
					"aria-hidden": true,
					style: {
						width: `calc((100% - 4px) / ${KINDS.length})`,
						transform: `translateX(${index * 100}%)`
					}
				}), KINDS.map((kind, at) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "tab",
					id: `dshlo-tab-${kind.id}`,
					className: Loadout_module_css_default.tab,
					"aria-selected": kind.id === value,
					"aria-controls": "dshlo-tabpanel",
					tabIndex: kind.id === value ? 0 : -1,
					onClick: () => {
						onChange(kind.id);
					},
					onKeyDown: (event) => {
						onKeyDown(event, at);
					},
					children: [t(kind.label), counts[kind.id] === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Loadout_module_css_default.count,
						children: counts[kind.id]
					})]
				}, kind.id))]
			});
		}
		function Row({ t, scope, locked, reload, notify, entry }) {
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(void 0);
			const [confirming, setConfirming] = (0, react.useState)(false);
			const [preview, setPreview] = (0, react.useState)(void 0);
			const target = scope.workspacePath === void 0 ? {} : { workspacePath: scope.workspacePath };
			const { item } = entry;
			/** Run `operation`, then reload; true when the operation succeeded (`reload` reports its own errors). */
			const run = (0, react.useCallback)(async (operation) => {
				setBusy(true);
				setError(void 0);
				try {
					await operation();
					await reload();
					return true;
				} catch (failure) {
					setError(messageOf(failure));
					return false;
				} finally {
					setBusy(false);
				}
			}, [reload]);
			const onOpen = async () => {
				if (preview !== void 0) {
					setPreview(void 0);
					return;
				}
				setError(void 0);
				try {
					setPreview(await call("read", {
						...target,
						path: item.file
					}));
				} catch (failure) {
					setError(messageOf(failure));
				}
			};
			let control;
			if (entry.kind === "instruction") control = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Loadout_module_css_default.fixed,
				title: t("alwaysLoadedHint"),
				children: t("alwaysLoaded")
			});
			else if (entry.kind === "skill") {
				const skill = entry.item;
				control = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkillStateControl, {
					t,
					value: skill.state,
					fileManual: skill.fileManual,
					disabled: busy || locked,
					onChange: (state) => {
						run(() => call("set-skill", {
							...target,
							level: scope.level,
							name: skill.name,
							state
						}));
					}
				});
			} else {
				const rule = entry.item;
				control = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
					t,
					checked: rule.enabled,
					disabled: busy || locked,
					onChange: (enabled) => {
						run(() => call("set-rule", {
							...target,
							id: rule.id,
							enabled
						}));
					}
				});
			}
			const skill = entry.kind === "skill" ? entry.item : void 0;
			const deletable = entry.kind === "rule" || skill !== void 0 && !skill.readOnly;
			const deletePath = skill?.entry ?? item.file;
			const description = entry.kind === "instruction" ? void 0 : entry.item.description;
			const state = skill?.state ?? (entry.kind === "rule" && !entry.item.enabled ? "off" : "on");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Loadout_module_css_default.row,
				"data-state": state,
				"data-overridden": skill?.overriddenBy !== void 0,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Loadout_module_css_default.rowLine,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Loadout_module_css_default.rowMain,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Loadout_module_css_default.name,
									children: [
										item.name,
										skill?.version !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Loadout_module_css_default.version,
											title: t("version", { version: skill.version }),
											children: versionTag(skill.version)
										}) : null,
										skill?.readOnly === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Loadout_module_css_default.badge,
											children: t("builtIn")
										}) : null
									]
								}),
								description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.desc,
									title: description,
									children: description
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.mono,
									children: item.file
								}),
								skill?.overriddenBy !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Loadout_module_css_default.mono,
									children: t("overridden", { path: skill.overriddenBy })
								}) : null
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Loadout_module_css_default.controls,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: Loadout_module_css_default.btn,
									"aria-expanded": preview !== void 0,
									onClick: () => {
										onOpen();
									},
									children: preview === void 0 ? t("open") : t("hide")
								}),
								deletable ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: Loadout_module_css_default.btn,
									"data-tone": "danger",
									"aria-label": t("delete"),
									title: t("delete"),
									disabled: busy,
									onClick: () => {
										setConfirming(true);
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TrashIcon, {})
								}) : null,
								control
							]
						})]
					}),
					confirming ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Confirm, {
						t,
						message: t("confirmDelete"),
						action: t("confirm"),
						busy,
						onCancel: () => {
							setConfirming(false);
						},
						onConfirm: () => {
							run(async () => {
								const { movedTo } = await call("remove", {
									...target,
									path: deletePath
								});
								if (movedTo !== void 0) notify(t("movedToDshTrash", {
									name: item.name,
									path: movedTo
								}));
							}).then((done) => {
								if (done) setConfirming(false);
							});
						}
					}) : null,
					error !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Loadout_module_css_default.error,
						role: "alert",
						children: error
					}) : null,
					preview !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
						className: Loadout_module_css_default.preview,
						children: preview.text
					}), preview.truncated ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Loadout_module_css_default.empty,
						children: t("truncated")
					}) : null] }) : null
				]
			});
		}
		/** `3.0.0` → `v3.0.0`; a version that does not start with a digit is shown as written. */
		function versionTag(version) {
			return /^\d/.test(version) ? `v${version}` : version;
		}
		/** Group heading: a skill or rule source, the folder an instruction file sits in, or who owns an MCP server. */
		function groupTitle(t, entry) {
			switch (entry.kind) {
				case "mcp": return t(`mcpSource.${entry.item.source}`);
				case "skill": return t(`source.${entry.item.source}`);
				case "rule": return t(`source.${entry.item.source}`);
				case "instruction": {
					const { location } = entry.item;
					if (location === "dsh" || location === "agents") return t(`location.${location}`);
					return location === "." ? t("projectRoot") : location;
				}
			}
		}
		function groupKey(entry) {
			return entry.kind === "instruction" ? entry.item.location : entry.item.source;
		}
		function entryKey(entry) {
			return entry.kind === "mcp" ? `mcp:${entry.item.name}` : entry.item.file;
		}
		function entriesOf(section) {
			switch (section.kind) {
				case "mcp": return section.items.map((item) => ({
					kind: "mcp",
					item
				}));
				case "skill": return section.items.map((item) => ({
					kind: "skill",
					item
				}));
				case "rule": return section.items.map((item) => ({
					kind: "rule",
					item
				}));
				case "instruction": return section.items.map((item) => ({
					kind: "instruction",
					item
				}));
			}
		}
		function Groups({ section, ...rowProps }) {
			const groups = /* @__PURE__ */ new Map();
			for (const entry of entriesOf(section)) {
				const key = groupKey(entry);
				groups.set(key, [...groups.get(key) ?? [], entry]);
			}
			return [...groups].map(([key, entries]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: Loadout_module_css_default.group,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Loadout_module_css_default.groupHead,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
						className: Loadout_module_css_default.groupTitle,
						children: entries[0] === void 0 ? key : groupTitle(rowProps.t, entries[0])
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Loadout_module_css_default.groupCount,
						children: entries.length
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: Loadout_module_css_default.list,
					children: entries.map((entry) => entry.kind === "mcp" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpRow, {
						server: entry.item,
						...rowProps
					}, entryKey(entry)) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Row, {
						entry,
						...rowProps
					}, entryKey(entry)))
				})]
			}, `${section.kind}:${key}`));
		}
		/**
		* A tab's sections in order. A titled section is a heading over its own
		* groups, with its own empty text; an untitled section renders its groups
		* directly.
		*/
		function Sections({ sections, ...rowProps }) {
			return sections.map((section) => {
				const list = section.items.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: Loadout_module_css_default.empty,
					children: section.empty
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Groups, {
					section,
					...rowProps
				});
				const body = section.note === void 0 ? list : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [section.items.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: Loadout_module_css_default.note,
					children: section.note
				}) : null, list] });
				if (section.title === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: Loadout_module_css_default.tabpanel,
					children: body
				}, section.kind);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: Loadout_module_css_default.part,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Loadout_module_css_default.partHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							className: Loadout_module_css_default.partTitle,
							children: section.title
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Loadout_module_css_default.groupCount,
							children: section.items.length
						})]
					}), body]
				}, section.kind);
			});
		}
		// src/client/LoadoutPage.tsx
		/** The Loadout Manager page: the loadout itself and the catalog subpage. */
		const SCOPE_KEY = "dsh-loadout-manager.scope";
		const TAB_KEY = "dsh-loadout-manager.tab";
		/** Workspace values are absolute paths, so they never equal this one. */
		const GLOBAL = "global";
		const noWorkspaces = (selector) => selector({ items: [] });
		const noSettings = () => void 0;
		/** Workspace title, with the path only when another workspace shares the title. */
		function optionLabel(item, all) {
			return all.filter((other) => other.title === item.title).length > 1 ? `${item.title} – ${item.path}` : item.title;
		}
		function LoadoutPage({ t, useWorkspaces = noWorkspaces, useOpenSettings = noSettings }) {
			const workspaces = useWorkspaces((snapshot) => snapshot.items);
			const openSettings = useOpenSettings();
			const [chosenScope, setChosenScope] = (0, react.useState)(() => stored.read(SCOPE_KEY) ?? GLOBAL);
			const scopeValue = chosenScope !== GLOBAL && workspaces.some((item) => item.path === chosenScope) ? chosenScope : GLOBAL;
			const workspacePath = scopeValue === GLOBAL ? void 0 : scopeValue;
			const [chosenTab, setChosenTab] = (0, react.useState)(() => stored.read(TAB_KEY) ?? KINDS[0]?.id ?? "");
			const kind = KINDS.find((item) => item.id === chosenTab) ?? KINDS[0];
			const [subpage, setSubpage] = (0, react.useState)("loadout");
			const [data, setData] = (0, react.useState)(void 0);
			const [error, setError] = (0, react.useState)(void 0);
			const [notices, setNotices] = (0, react.useState)(void 0);
			const reload = (0, react.useCallback)(async () => {
				try {
					const value = await call("state", workspacePath === void 0 ? {} : { workspacePath });
					setData({
						for: workspacePath,
						value
					});
					setError(void 0);
				} catch (failure) {
					setError(messageOf(failure));
				}
			}, [workspacePath]);
			(0, react.useEffect)(() => {
				reload();
			}, [reload]);
			const settling = subpage === "loadout" && kind?.id === "mcp" && (data?.value.global.mcp ?? []).some(isSettling);
			(0, react.useEffect)(() => {
				if (!settling) return void 0;
				const timer = window.setInterval(() => {
					reload();
				}, 2e3);
				return () => {
					window.clearInterval(timer);
				};
			}, [settling, reload]);
			const pickScope = (value) => {
				setChosenScope(value);
				stored.write(SCOPE_KEY, value);
			};
			const pickTab = (value) => {
				setChosenTab(value);
				stored.write(TAB_KEY, value);
			};
			const current = data !== void 0 && data.for === workspacePath ? data.value : void 0;
			const group = current === void 0 ? void 0 : workspacePath === void 0 ? current.global : current.workspace;
			const scope = workspacePath === void 0 ? { level: "global" } : {
				level: "project",
				workspacePath
			};
			const projectRoot = current?.workspace?.projectRoot ?? workspacePath;
			const rulesHint = workspacePath === void 0 ? "~/.agents/rules" : `${projectRoot}/.agents/rules`;
			const locked = group?.error !== void 0;
			const counts = group === void 0 ? {} : Object.fromEntries(KINDS.map((item) => [item.id, countOf(item, group)]));
			const catalogOpen = subpage === "catalog";
			const noticeKey = `${scopeValue}:${kind?.id ?? ""}`;
			const shownNotices = notices?.for === noticeKey ? notices.texts : [];
			const notify = (text) => {
				setNotices((current) => ({
					for: noticeKey,
					texts: current?.for === noticeKey ? [...current.texts, text] : [text]
				}));
			};
			const scopeHint = workspacePath === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: workspaces.length === 0 ? t("noWorkspaces") : t("globalHint") }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: projectRoot });
			const scopePicker = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: Loadout_module_css_default.select,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ScopeIcon, { global: workspacePath === void 0 }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
						className: Loadout_module_css_default.picker,
						"aria-label": t("scope"),
						title: workspacePath ?? t("globalHint"),
						value: scopeValue,
						disabled: workspaces.length === 0,
						onChange: (event) => {
							pickScope(event.target.value);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: GLOBAL,
							children: t("global")
						}), workspaces.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: item.path,
							children: optionLabel(item, workspaces)
						}, item.workspaceId))]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronIcon, {})
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Loadout_module_css_default.page,
				"aria-busy": !catalogOpen && group === void 0 && error === void 0,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("header", {
					className: Loadout_module_css_default.head,
					"data-window-drag": true,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Loadout_module_css_default.headInner,
						children: [
							catalogOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Loadout_module_css_default.heading,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("nav", {
										className: Loadout_module_css_default.crumbs,
										"aria-label": t("breadcrumbs"),
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: Loadout_module_css_default.crumb,
												onClick: () => {
													setSubpage("loadout");
												},
												children: t("title")
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: Loadout_module_css_default.crumbSep,
												"aria-hidden": true,
												children: "/"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: Loadout_module_css_default.crumbCurrent,
												children: t("catalogTab")
											})
										]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
										className: Loadout_module_css_default.title,
										children: t("catalogTab")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: Loadout_module_css_default.intro,
										children: t("catalogIntro")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: Loadout_module_css_default.scopeMeta,
										children: scopeHint
									})
								]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Loadout_module_css_default.heading,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
										className: Loadout_module_css_default.title,
										children: t("title")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: Loadout_module_css_default.intro,
										children: t("intro")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Loadout_module_css_default.scopeMeta,
										children: [scopeHint, group !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
											t("savedToLabel"),
											" ",
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: group.loadoutPath })
										] }) : null]
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Loadout_module_css_default.toolbar,
								children: [
									catalogOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										id: "dshlo-back",
										className: Loadout_module_css_default.btn,
										"data-tone": "outline",
										onClick: () => {
											setSubpage("loadout");
										},
										children: t("back")
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										id: "dshlo-open-catalog",
										className: Loadout_module_css_default.btn,
										"data-tone": "outline",
										onClick: () => {
											setSubpage("catalog");
										},
										children: t("catalogTab")
									}),
									scopePicker,
									openSettings === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										id: "dshlo-plugin-settings",
										className: Loadout_module_css_default.btn,
										"data-tone": "icon",
										"aria-label": t("pluginSettings"),
										title: t("pluginSettings"),
										onClick: openSettings,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GearIcon, {})
									})
								]
							}),
							catalogOpen ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Loadout_module_css_default.headTabs,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tabs, {
									t,
									value: kind?.id ?? "",
									counts,
									onChange: pickTab
								})
							})
						]
					})
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: Loadout_module_css_default.body,
					children: catalogOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CatalogPanel, {
						t,
						scope,
						onChanged: reload
					}, `catalog:${scopeValue}`) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Loadout_module_css_default.tabpanel,
						role: "tabpanel",
						id: "dshlo-tabpanel",
						"aria-labelledby": `dshlo-tab-${kind?.id ?? ""}`,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Loadout_module_css_default.notice,
								role: "status",
								children: shownNotices.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: shownNotices.map((text, at) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: text }, at)) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: Loadout_module_css_default.btn,
									"data-tone": "outline",
									onClick: () => {
										setNotices(void 0);
									},
									children: t("dismiss")
								})] }) : null
							}),
							error !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Loadout_module_css_default.error,
								role: "alert",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: error }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: Loadout_module_css_default.btn,
									"data-tone": "outline",
									onClick: () => {
										reload();
									},
									children: t("retry")
								})]
							}) : null,
							group === void 0 && error === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Loadout_module_css_default.empty,
								role: "status",
								children: t("loading")
							}) : null,
							group?.error !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Loadout_module_css_default.error,
								role: "alert",
								children: t("malformed", {
									path: group.loadoutPath,
									error: group.error
								})
							}) : null,
							group !== void 0 && kind !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Sections, {
								sections: kind.sections(t, group, {
									level: scope.level,
									rulesHint,
									loadoutPath: group.loadoutPath
								}),
								t,
								scope,
								locked,
								reload,
								notify
							}, `${scopeValue}:${kind.id}`) : null
						]
					})
				})]
			});
		}
		// src/client/turn-skills.ts
		const MODEL_SKILLS = "dsh-loadout-manager.model-skills";
		const USER_SKILLS = "dsh-loadout-manager.user-skills";
		const SKILL_INVOCATIONS = "dsh-loadout-manager.skill-invocations";
		const modelSkills = {
			kind: MODEL_SKILLS,
			match: (event) => {
				if (event.type === "turn/start") return {
					id: String(event.data.turn),
					role: "start"
				};
				if (event.type === "tool/call" || event.type === "tool/result") return {
					id: String(event.data.turn),
					role: "update"
				};
				return null;
			},
			start: (_context, match) => {
				if (match.event.type !== "turn/start") throw new Error(`${MODEL_SKILLS} starts at turn/start`);
				return {
					turn: match.event.data.turn,
					calls: /* @__PURE__ */ new Map(),
					names: []
				};
			},
			update: (context, match) => {
				const state = context.state;
				const event = match.event;
				if (event.type === "tool/call") {
					const name = event.data.name === "skill" ? skillArgument(event.data.arguments) : void 0;
					if (name === void 0) return state;
					return {
						...state,
						calls: new Map(state.calls).set(String(event.data.callId), name)
					};
				}
				if (event.type !== "tool/result") return state;
				const message = event.data.message;
				const callId = String(message.source.callId);
				const name = state.calls.get(callId);
				if (name === void 0 || message.isError === true || event.data.error !== void 0) return state;
				return state.names.includes(name) ? state : {
					...state,
					names: [...state.names, name]
				};
			},
			buildLocationData: publishNames(MODEL_SKILLS)
		};
		const invocations = {
			kind: SKILL_INVOCATIONS,
			match: (event) => {
				if (event.type !== "user/message" || event.surfaceOp !== "append") return null;
				return invokedSkill(event.data.source) === void 0 ? null : {
					id: String(event.data.id),
					role: "start"
				};
			},
			start: (_context, match, reader) => {
				const name = match.event.type === "user/message" ? invokedSkill(match.event.data.source) : void 0;
				const location = match.location;
				const turn = location.kind === "turn" || location.kind === "step" ? location.turn.turn : void 0;
				if (name === void 0 || turn === void 0) return {
					turn,
					names: []
				};
				const earlier = reader.previous(SKILL_INVOCATIONS)?.state;
				const names = earlier?.turn === turn ? earlier.names : [];
				return {
					turn,
					names: names.includes(name) ? names : [...names, name]
				};
			},
			update: (context) => context.state,
			publication: () => "none"
		};
		const userSkills = {
			kind: USER_SKILLS,
			match: (event) => event.type === "turn/end" ? {
				id: String(event.data.turn),
				role: "start"
			} : null,
			start: (_context, match, reader) => {
				if (match.event.type !== "turn/end") throw new Error(`${USER_SKILLS} starts at turn/end`);
				const turn = match.event.data.turn;
				const last = reader.previous(SKILL_INVOCATIONS)?.state;
				return {
					turn,
					names: last !== void 0 && last.turn === turn ? last.names : []
				};
			},
			update: (context) => context.state,
			buildLocationData: publishNames(USER_SKILLS)
		};
		/** Publish a per-turn Context's names as Turn data under its kind, keeping the value while it is unchanged. */
		function publishNames(key) {
			return (context, scope, previous) => {
				const state = context.state;
				if (scope !== "turn" || state === void 0 || state.names.length === 0) return null;
				if (previous?.kind === "turn" && previous.key === key && previous.value === state.names) return previous;
				return {
					kind: "turn",
					turn: state.turn,
					key,
					value: state.names
				};
			};
		}
		/** Registered with `uiConversation.events.register`, in this order. */
		const turnSkillDefinitions = [
			modelSkills,
			invocations,
			userSkills
		];
		/** `/name` calls first, then the model's loads, each name once. */
		function mergeTurnSkills(user = [], model = []) {
			const skills = user.map((name) => ({
				name,
				by: "user"
			}));
			for (const name of model) if (!skills.some((skill) => skill.name === name)) skills.push({
				name,
				by: "model"
			});
			return skills;
		}
		function invokedSkill(source) {
			if (typeof source !== "object" || source === null) return void 0;
			const { kind, name } = source;
			return kind === "skill-invocation" ? skillName(name) : void 0;
		}
		function skillArgument(raw) {
			let parsed;
			try {
				parsed = JSON.parse(raw);
			} catch {
				return;
			}
			return typeof parsed === "object" && parsed !== null ? skillName(parsed.name) : void 0;
		}
		function skillName(value) {
			return typeof value === "string" && value.trim() !== "" ? value.trim() : void 0;
		}
		// src/client/TurnSkillsTail.tsx
		/**
		* The Turn skills line under a finished turn: the skills the turn used, the
		* `/name` calls first. Hidden when the turn used none or the line is switched
		* off on the plugin's configuration page.
		*/
		function TurnSkillsTail({ turn, t }) {
			const shown = useTurnSkillsShown();
			const user = useSource(turn.data.source(USER_SKILLS));
			const model = useSource(turn.data.source(MODEL_SKILLS));
			if (!shown) return null;
			const skills = mergeTurnSkills(user, model);
			if (skills.length === 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Loadout_module_css_default.turnSkills,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Loadout_module_css_default.turnSkillsMark,
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LoadoutIcon, { size: 14 })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Loadout_module_css_default.turnSkillsLabel,
						children: t("turnSkills.label")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Loadout_module_css_default.turnSkillsItems,
						children: skills.map((skill) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Loadout_module_css_default.turnSkill,
							title: t(`turnSkills.by.${skill.by}`),
							children: skill.name
						}, skill.name))
					})
				]
			});
		}
		function useSource(source) {
			return (0, react.useSyncExternalStore)(source.subscribe, source.getSnapshot);
		}
		// src/client/locale.ts
		/**
		* Page copy. English is the source of the key set: every other locale is a
		* `Record<LoadoutKey, string>`, so a missing or extra key fails typecheck.
		* Placeholders use `{name}`, as `ctx.locale` expects.
		*/
		const NS = PLUGIN_SLUG;
		const en = {
			nav: "Loadout Manager",
			title: "Loadout Manager",
			intro: "Choose which skills and rules agents carry. Changes apply from the next agent step.",
			catalogTab: "Catalog",
			catalogIntro: "Install skills and rules from the indexes you configure. Changes apply from the next agent step.",
			back: "Back",
			pluginSettings: "Plugin settings",
			breadcrumbs: "Breadcrumbs",
			catalogSources: "Indexes",
			catalogSourcesNote: "An index is a git repository, a local directory with loadout-index.json, or a direct HTTP link to that JSON. It can list skills and rules.",
			catalogSourcesFile: "File: {path}",
			catalogNoSources: "No indexes yet. Add a source below.",
			catalogAdd: "Add source",
			catalogPlaceholder: "https://…/loadout-index.json, owner/repo, or /absolute/path",
			catalogRefresh: "Refresh",
			catalogRefreshAll: "Refresh all",
			catalogRemove: "Remove",
			catalogRemoveConfirm: "Remove this index? Already installed items stay.",
			catalogAvailable: "Available",
			catalogSearch: "Search skills and rules",
			catalogScopeNote: "Install writes into the scope chosen at the top of the page.",
			catalogNoMatches: "Nothing matches.",
			catalogEmpty: "The indexes list no skills or rules.",
			catalogLoading: "Loading catalog…",
			catalogFetched: "Last read {time}",
			catalogNeverRead: "Not read yet",
			catalogItems: "{count} items",
			"catalogKind.skill": "Skill",
			"catalogKind.rule": "Rule",
			"catalogSource.git": "Git",
			"catalogSource.local": "Local",
			"catalogSource.http": "HTTP",
			catalogInstall: "Install",
			catalogUpdate: "Update",
			catalogReplace: "Replace and update",
			catalogUpdateAll: "Update all ({count})",
			catalogUpdatingAll: "Updating…",
			catalogUpdateAllDone: "Updated: {updated}.",
			catalogUpdateAllDoneSkipped: "Updated: {updated}. Skipped: {skipped}; update these from their own rows.",
			catalogInstalled: "Installed",
			catalogInstalledGlobal: "Installed globally",
			catalogInstalledProject: "Installed here",
			catalogUpdateAvailable: "Update available",
			catalogModified: "Local changes",
			catalogForeign: "Installed from {source}",
			catalogUnmanaged: "Same name, not from an index",
			catalogReplaceCopy: "Replace",
			catalogModifiedConfirm: "This copy has local changes. Updating replaces them.",
			catalogUnmanagedConfirm: "{path} already exists and was not installed from an index. Installing replaces it, and the old copy goes to the trash.",
			catalogForeignConfirm: "This copy was installed from {source}. Installing replaces it with the copy from this index, and the old copy goes to the trash.",
			global: "Global",
			globalHint: "Skills and rules from ~/.dsh, ~/.agents, and built-in skills",
			scope: "Scope",
			tabs: "Item kinds",
			savedToLabel: "Saved to",
			noWorkspaces: "No workspaces yet. Add one in the sidebar to manage its skills and rules.",
			skills: "Skills",
			noSkills: "No skills here.",
			noRules: "No rule files. Put .md files into {path}.",
			instructionsTab: "Instructions",
			instructionFiles: "Instruction files",
			rules: "Rules",
			noGlobalInstructions: "No AGENTS.md in ~/.dsh or ~/.agents.",
			noProjectInstructions: "No AGENTS.md, CLAUDE.md, or their .local.md variants from the project root down to this workspace.",
			alwaysLoaded: "Always loaded",
			alwaysLoadedHint: "DSH adds this file to the context of every session in this scope. Loadout Manager does not switch it.",
			projectRoot: "Project root",
			"state.on": "On",
			"state.manual": "Manual",
			"state.off": "Off",
			"stateHint.on": "In the model catalog and the / menu",
			"stateHint.manual": "Hidden from the model, still available as /name",
			"stateHint.off": "Hidden everywhere",
			fileManual: "The skill file sets disable-model-invocation, so it cannot be On",
			overridden: "Overridden by {path}",
			builtIn: "Built in",
			version: "Version {version}",
			ruleOn: "Rule is on",
			ruleOff: "Rule is off",
			open: "Open",
			hide: "Hide",
			delete: "Delete",
			confirmDelete: "Move to the trash?",
			cancel: "Cancel",
			confirm: "Move to trash",
			movedToDshTrash: "The system trash is unavailable, so {name} was moved to {path}.",
			dismiss: "Dismiss",
			loading: "Loading…",
			retry: "Retry",
			malformed: "{path} is malformed: {error}. Fix the file to change this group.",
			truncated: "Showing the first 256 KB.",
			"source.project-dsh": ".dsh/skills",
			"source.project-agents": ".agents/skills",
			"source.custom": "Custom and built-in",
			"source.user-dsh": "~/.dsh/skills",
			"source.user-agents": "~/.agents/skills",
			"source.dsh": "~/.dsh/rules",
			"source.agents": "~/.agents/rules",
			"source.project": ".agents/rules",
			"location.dsh": "~/.dsh",
			"location.agents": "~/.agents",
			mcpTab: "MCP",
			noMcp: "No MCP servers in this profile. Add them in DSH settings.",
			mcpUnavailable: "This DSH profile has no MCP server manager.",
			mcpNoteGlobal: "The switch starts or stops a server for every workspace and is saved to your DSH profile.",
			mcpNoteProject: "The switch hides or shows a server's tools for agents in this workspace and is saved to {path}.",
			"mcpSource.profile": "Profile servers",
			"mcpSource.plugin": "From plugins",
			"mcpState.connected": "Connected, tools: {count}",
			"mcpState.connecting": "Connecting…",
			"mcpState.reconnecting": "Reconnecting, attempt {attempt} of {max}",
			"mcpState.waiting-credentials": "Waiting for credentials",
			"mcpState.failed": "Failed",
			"mcpState.closed": "Stopped",
			"mcpState.disabled": "Off",
			mcpTools: "Tools ({count})",
			mcpProbe: "Check",
			mcpProbing: "Checking…",
			mcpProbeServer: "The server",
			mcpProbeOk: "{server} answered in {ms} ms, tools: {count}",
			mcpProbeFailed: "Check failed at the {stage} stage: {message}",
			mcpProbeTruncated: "The server has more tools than shown.",
			mcpRestart: "Restart",
			mcpServerOn: "Server is running",
			mcpServerOff: "Server is stopped",
			mcpUsedHere: "Tools are available in this workspace",
			mcpHiddenHere: "Tools are hidden in this workspace",
			mcpPluginOwned: "Registered by a plugin; it runs while that plugin is enabled.",
			mcpOffGlobally: "Stopped globally: switch it on in Global first.",
			"config.autoUpdate.title": "Auto-update installed skills and rules",
			"config.autoUpdate.hint": "Every 30 minutes, refresh the indexes and update the skills and rules installed from them. Local edits and project installs are left alone.",
			"config.saveFailed": "The change was not saved. Try again.",
			"config.turnSkills.title": "Show the skills each turn used",
			"config.turnSkills.hint": "A Turn skills line under each finished turn lists the skills the agent loaded and the ones you called as /name. Applies to this browser.",
			"turnSkills.label": "Turn skills",
			"turnSkills.by.model": "Loaded by the agent",
			"turnSkills.by.user": "Called as /name"
		};
		const ru = {
			nav: "Loadout Manager",
			title: "Loadout Manager",
			intro: "Выберите, какие скиллы и правила берут с собой агенты. Изменения действуют со следующего шага агента.",
			catalogTab: "Каталог",
			catalogIntro: "Устанавливайте скиллы и правила из настроенных индексов. Изменения действуют со следующего шага агента.",
			back: "Назад",
			pluginSettings: "Настройки плагина",
			breadcrumbs: "Навигационная цепочка",
			catalogSources: "Индексы",
			catalogSourcesNote: "Индекс – это git-репозиторий, локальный каталог с loadout-index.json или прямая HTTP-ссылка на этот JSON. В нём могут быть скиллы и правила.",
			catalogSourcesFile: "Файл: {path}",
			catalogNoSources: "Индексов пока нет. Добавьте источник ниже.",
			catalogAdd: "Добавить источник",
			catalogPlaceholder: "https://…/loadout-index.json, owner/repo или /абсолютный/путь",
			catalogRefresh: "Обновить",
			catalogRefreshAll: "Обновить всё",
			catalogRemove: "Удалить",
			catalogRemoveConfirm: "Удалить этот индекс? Установленные элементы останутся.",
			catalogAvailable: "Доступно",
			catalogSearch: "Поиск скиллов и правил",
			catalogScopeNote: "Установка идёт в область, выбранную вверху страницы.",
			catalogNoMatches: "Ничего не найдено.",
			catalogEmpty: "В индексах нет скиллов и правил.",
			catalogLoading: "Загрузка каталога…",
			catalogFetched: "Последнее чтение: {time}",
			catalogNeverRead: "Ещё не читался",
			catalogItems: "Элементов: {count}",
			"catalogKind.skill": "Скилл",
			"catalogKind.rule": "Правило",
			"catalogSource.git": "Git",
			"catalogSource.local": "Локальный",
			"catalogSource.http": "HTTP",
			catalogInstall: "Установить",
			catalogUpdate: "Обновить",
			catalogReplace: "Заменить и обновить",
			catalogUpdateAll: "Установить обновления ({count})",
			catalogUpdatingAll: "Обновление…",
			catalogUpdateAllDone: "Обновлено: {updated}.",
			catalogUpdateAllDoneSkipped: "Обновлено: {updated}. Пропущено: {skipped} – обновите их кнопкой в строке.",
			catalogInstalled: "Установлен",
			catalogInstalledGlobal: "Установлен глобально",
			catalogInstalledProject: "Установлен здесь",
			catalogUpdateAvailable: "Доступно обновление",
			catalogModified: "Локальные изменения",
			catalogForeign: "Установлен из «{source}»",
			catalogUnmanaged: "Есть одноимённый, не из индекса",
			catalogReplaceCopy: "Заменить",
			catalogModifiedConfirm: "У этой копии есть локальные изменения. Обновление их заменит.",
			catalogUnmanagedConfirm: "{path} уже существует и установлен не из индекса. Установка заменит его, а старая копия уйдёт в корзину.",
			catalogForeignConfirm: "Эта копия установлена из «{source}». Установка заменит её копией из этого индекса, а старая уйдёт в корзину.",
			global: "Глобальные",
			globalHint: "Скиллы и правила из ~/.dsh, ~/.agents и встроенные скиллы",
			scope: "Область",
			tabs: "Виды элементов",
			savedToLabel: "Сохраняется в",
			noWorkspaces: "Workspace пока нет. Добавьте его в боковой панели, чтобы управлять его скиллами и правилами.",
			skills: "Скиллы",
			noSkills: "Скиллов нет.",
			noRules: "Файлов правил нет. Положите .md-файлы в {path}.",
			instructionsTab: "Инструкции",
			instructionFiles: "Файлы инструкций",
			rules: "Правила",
			noGlobalInstructions: "В ~/.dsh и ~/.agents нет AGENTS.md.",
			noProjectInstructions: "От корня проекта до этого workspace нет AGENTS.md, CLAUDE.md и их вариантов .local.md.",
			alwaysLoaded: "Всегда загружается",
			alwaysLoadedHint: "DSH добавляет этот файл в контекст каждой сессии этой области. Loadout Manager его не переключает.",
			projectRoot: "Корень проекта",
			"state.on": "Вкл",
			"state.manual": "Вручную",
			"state.off": "Выкл",
			"stateHint.on": "В каталоге модели и в меню /",
			"stateHint.manual": "Модель не видит, но вызывается через /name",
			"stateHint.off": "Скрыт везде",
			fileManual: "В файле скилла стоит disable-model-invocation, поэтому включить его нельзя",
			overridden: "Перекрыт: {path}",
			builtIn: "Встроенный",
			version: "Версия {version}",
			ruleOn: "Правило включено",
			ruleOff: "Правило выключено",
			open: "Открыть",
			hide: "Скрыть",
			delete: "Удалить",
			confirmDelete: "Переместить в корзину?",
			cancel: "Отмена",
			confirm: "В корзину",
			movedToDshTrash: "Системная корзина недоступна, поэтому {name} теперь в {path}.",
			dismiss: "Закрыть",
			loading: "Загрузка…",
			retry: "Повторить",
			malformed: "{path} повреждён: {error}. Исправьте файл, чтобы менять эту группу.",
			truncated: "Показаны первые 256 КБ.",
			"source.project-dsh": ".dsh/skills",
			"source.project-agents": ".agents/skills",
			"source.custom": "Дополнительные и встроенные",
			"source.user-dsh": "~/.dsh/skills",
			"source.user-agents": "~/.agents/skills",
			"source.dsh": "~/.dsh/rules",
			"source.agents": "~/.agents/rules",
			"source.project": ".agents/rules",
			"location.dsh": "~/.dsh",
			"location.agents": "~/.agents",
			mcpTab: "MCP",
			noMcp: "В профиле нет MCP-серверов. Добавьте их в настройках DSH.",
			mcpUnavailable: "В этом профиле DSH нет менеджера MCP-серверов.",
			mcpNoteGlobal: "Переключатель запускает или останавливает сервер во всех workspace и сохраняется в профиле DSH.",
			mcpNoteProject: "Переключатель скрывает или показывает инструменты сервера агентам этого workspace и сохраняется в {path}.",
			"mcpSource.profile": "Серверы профиля",
			"mcpSource.plugin": "Из плагинов",
			"mcpState.connected": "Подключён, инструментов: {count}",
			"mcpState.connecting": "Подключается…",
			"mcpState.reconnecting": "Переподключение, попытка {attempt} из {max}",
			"mcpState.waiting-credentials": "Ждёт учётные данные",
			"mcpState.failed": "Ошибка",
			"mcpState.closed": "Остановлен",
			"mcpState.disabled": "Выключен",
			mcpTools: "Инструменты ({count})",
			mcpProbe: "Проверить",
			mcpProbing: "Проверка…",
			mcpProbeServer: "Сервер",
			mcpProbeOk: "{server} ответил за {ms} мс, инструментов: {count}",
			mcpProbeFailed: "Проверка не прошла на этапе {stage}: {message}",
			mcpProbeTruncated: "Инструментов у сервера больше, чем показано.",
			mcpRestart: "Перезапустить",
			mcpServerOn: "Сервер запущен",
			mcpServerOff: "Сервер остановлен",
			mcpUsedHere: "Инструменты доступны в этом workspace",
			mcpHiddenHere: "Инструменты скрыты в этом workspace",
			mcpPluginOwned: "Зарегистрирован плагином и работает, пока этот плагин включён.",
			mcpOffGlobally: "Сервер остановлен глобально: сначала включите его в «Глобальных».",
			"config.autoUpdate.title": "Автообновление установленных скиллов и правил",
			"config.autoUpdate.hint": "Каждые 30 минут перечитывать индексы и обновлять установленные из них скиллы и правила. Локальные правки и проектные установки не трогаются.",
			"config.saveFailed": "Изменение не сохранено. Попробуйте ещё раз.",
			"config.turnSkills.title": "Показывать скиллы хода",
			"config.turnSkills.hint": "Под каждым завершённым ходом строка «Скиллы хода» перечисляет скиллы, которые загрузил агент и которые вы вызвали через /name. Действует в этом браузере.",
			"turnSkills.label": "Скиллы хода",
			"turnSkills.by.model": "Загрузил агент",
			"turnSkills.by.user": "Вызван через /name"
		};
		const zh = {
			nav: "Loadout Manager",
			title: "Loadout Manager",
			intro: "选择智能体携带哪些技能和规则。更改从智能体的下一步开始生效。",
			catalogTab: "目录",
			catalogIntro: "从配置的索引安装技能和规则。更改从智能体的下一步开始生效。",
			back: "返回",
			pluginSettings: "插件设置",
			breadcrumbs: "面包屑导航",
			catalogSources: "索引",
			catalogSourcesNote: "索引可以是包含 loadout-index.json 的 Git 仓库、本地目录，或指向该 JSON 的 HTTP 链接。其中可以列出技能和规则。",
			catalogSourcesFile: "文件：{path}",
			catalogNoSources: "还没有索引。请在下方添加来源。",
			catalogAdd: "添加来源",
			catalogPlaceholder: "https://…/loadout-index.json、owner/repo 或 /绝对路径",
			catalogRefresh: "刷新",
			catalogRefreshAll: "全部刷新",
			catalogRemove: "删除",
			catalogRemoveConfirm: "删除此索引？已安装的项目会保留。",
			catalogAvailable: "可用",
			catalogSearch: "搜索技能和规则",
			catalogScopeNote: "安装会写入页面顶部选择的范围。",
			catalogNoMatches: "没有匹配项。",
			catalogEmpty: "索引中没有技能或规则。",
			catalogLoading: "正在加载目录…",
			catalogFetched: "上次读取：{time}",
			catalogNeverRead: "尚未读取",
			catalogItems: "{count} 项",
			"catalogKind.skill": "技能",
			"catalogKind.rule": "规则",
			"catalogSource.git": "Git",
			"catalogSource.local": "本地",
			"catalogSource.http": "HTTP",
			catalogInstall: "安装",
			catalogUpdate: "更新",
			catalogReplace: "替换并更新",
			catalogUpdateAll: "全部更新（{count}）",
			catalogUpdatingAll: "正在更新…",
			catalogUpdateAllDone: "已更新：{updated}。",
			catalogUpdateAllDoneSkipped: "已更新：{updated}。已跳过：{skipped}，请在各自的行中更新。",
			catalogInstalled: "已安装",
			catalogInstalledGlobal: "已全局安装",
			catalogInstalledProject: "已在此处安装",
			catalogUpdateAvailable: "有可用更新",
			catalogModified: "本地更改",
			catalogForeign: "已从 {source} 安装",
			catalogUnmanaged: "存在同名项，并非从索引安装",
			catalogReplaceCopy: "替换",
			catalogModifiedConfirm: "此副本有本地更改。更新将替换它们。",
			catalogUnmanagedConfirm: "{path} 已存在，且不是从索引安装的。安装将替换它，旧副本会移到回收站。",
			catalogForeignConfirm: "此副本是从 {source} 安装的。安装将用此索引中的副本替换它，旧副本会移到回收站。",
			global: "全局",
			globalHint: "来自 ~/.dsh、~/.agents 的技能和规则，以及内置技能",
			scope: "范围",
			tabs: "项目类型",
			savedToLabel: "保存到",
			noWorkspaces: "还没有工作区。在侧边栏添加工作区后即可管理其技能和规则。",
			skills: "技能",
			noSkills: "这里没有技能。",
			noRules: "没有规则文件。请将 .md 文件放到 {path}。",
			instructionsTab: "指令",
			instructionFiles: "指令文件",
			rules: "规则",
			noGlobalInstructions: "~/.dsh 和 ~/.agents 中没有 AGENTS.md。",
			noProjectInstructions: "从项目根目录到此工作区，没有 AGENTS.md、CLAUDE.md 或它们的 .local.md 版本。",
			alwaysLoaded: "始终加载",
			alwaysLoadedHint: "DSH 会把此文件加入该范围内每个会话的上下文。Loadout Manager 不切换它。",
			projectRoot: "项目根目录",
			"state.on": "开",
			"state.manual": "手动",
			"state.off": "关",
			"stateHint.on": "出现在模型目录和 / 菜单中",
			"stateHint.manual": "对模型隐藏，仍可通过 /name 调用",
			"stateHint.off": "在所有位置隐藏",
			fileManual: "技能文件设置了 disable-model-invocation，因此无法设为“开”",
			overridden: "已被 {path} 覆盖",
			builtIn: "内置",
			version: "版本 {version}",
			ruleOn: "规则已启用",
			ruleOff: "规则已停用",
			open: "打开",
			hide: "收起",
			delete: "删除",
			confirmDelete: "移到回收站？",
			cancel: "取消",
			confirm: "移到回收站",
			movedToDshTrash: "系统回收站不可用，{name} 已移至 {path}。",
			dismiss: "关闭",
			loading: "加载中…",
			retry: "重试",
			malformed: "{path} 格式错误：{error}。修复该文件后才能更改此组。",
			truncated: "仅显示前 256 KB。",
			"source.project-dsh": ".dsh/skills",
			"source.project-agents": ".agents/skills",
			"source.custom": "自定义和内置",
			"source.user-dsh": "~/.dsh/skills",
			"source.user-agents": "~/.agents/skills",
			"source.dsh": "~/.dsh/rules",
			"source.agents": "~/.agents/rules",
			"source.project": ".agents/rules",
			"location.dsh": "~/.dsh",
			"location.agents": "~/.agents",
			mcpTab: "MCP",
			noMcp: "此配置中没有 MCP 服务器。请在 DSH 设置中添加。",
			mcpUnavailable: "此 DSH 配置没有 MCP 服务器管理器。",
			mcpNoteGlobal: "开关会在所有工作区中启动或停止服务器，并保存到 DSH 配置。",
			mcpNoteProject: "开关会对此工作区的智能体隐藏或显示服务器的工具，并保存到 {path}。",
			"mcpSource.profile": "配置中的服务器",
			"mcpSource.plugin": "来自插件",
			"mcpState.connected": "已连接，工具：{count}",
			"mcpState.connecting": "连接中…",
			"mcpState.reconnecting": "重新连接中，第 {attempt} 次，共 {max} 次",
			"mcpState.waiting-credentials": "等待凭据",
			"mcpState.failed": "失败",
			"mcpState.closed": "已停止",
			"mcpState.disabled": "已关闭",
			mcpTools: "工具（{count}）",
			mcpProbe: "检查",
			mcpProbing: "检查中…",
			mcpProbeServer: "服务器",
			mcpProbeOk: "{server} 在 {ms} 毫秒内响应，工具：{count}",
			mcpProbeFailed: "检查在 {stage} 阶段失败：{message}",
			mcpProbeTruncated: "服务器的工具多于此处显示的数量。",
			mcpRestart: "重启",
			mcpServerOn: "服务器正在运行",
			mcpServerOff: "服务器已停止",
			mcpUsedHere: "工具在此工作区可用",
			mcpHiddenHere: "工具在此工作区已隐藏",
			mcpPluginOwned: "由插件注册，在该插件启用期间运行。",
			mcpOffGlobally: "服务器已在全局停止：请先在“全局”中启用它。",
			"config.autoUpdate.title": "自动更新已安装的技能和规则",
			"config.autoUpdate.hint": "每 30 分钟重新读取索引，并更新从中安装的技能和规则。本地修改和项目级安装不会被改动。",
			"config.saveFailed": "更改未保存。请重试。",
			"config.turnSkills.title": "显示每个回合使用的技能",
			"config.turnSkills.hint": "在每个已完成回合下方的“本回合技能”一行中，列出智能体加载的技能和你通过 /name 调用的技能。仅对当前浏览器生效。",
			"turnSkills.label": "本回合技能",
			"turnSkills.by.model": "由智能体加载",
			"turnSkills.by.user": "通过 /name 调用"
		};
		// src/client/plugin-settings.ts
		/**
		* The way from the Loadout Manager page to the plugin's own details on the
		* Plugins page. The `pluginNavigation` service is optional: while the Plugins
		* panel provides it, the seat holds an opener and the page shows its settings
		* button; without it the seat is empty and the button stays hidden.
		*/
		function createSettingsSeat() {
			let current;
			const listeners = /* @__PURE__ */ new Set();
			const notify = () => {
				for (const listener of listeners) listener();
			};
			const subscribe = (listener) => {
				listeners.add(listener);
				return () => {
					listeners.delete(listener);
				};
			};
			const read = () => current;
			return {
				provide(open) {
					current = open;
					notify();
					return () => {
						if (current !== open) return;
						current = void 0;
						notify();
					};
				},
				useOpenSettings: () => (0, react.useSyncExternalStore)(subscribe, read, read)
			};
		}
		// src/client/index.tsx
		/** Sidebar entry id and `main` panel key. */
		const PANEL_ID = NS;
		const inject = ["slots", "locale"];
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, "en", en), "dsh-loadout-manager: locale en");
			ctx.effect(() => ctx.locale.register(NS, "ru", ru), "dsh-loadout-manager: locale ru");
			ctx.effect(() => ctx.locale.register(NS, "zh", zh), "dsh-loadout-manager: locale zh");
			const t = ctx.locale.bind(NS);
			const settings = createSettingsSeat();
			ctx.inject(["pluginNavigation"], (inner) => {
				inner.effect(() => settings.provide(() => {
					inner.pluginNavigation.openBundle(PLUGIN_NAME);
				}), "dsh-loadout-manager: settings button");
			});
			ctx.slots.inject("main", () => ctx.slots.register({
				name: "main",
				key: PANEL_ID,
				locale: NS,
				inject: () => ({ useOpenSettings: settings.useOpenSettings })
			}, LoadoutPage));
			ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
				name: "sidebar.panellist",
				id: PANEL_ID,
				order: 20,
				label: () => t("nav"),
				locale: NS
			}, LoadoutIcon));
			ctx.slots.inject("plugins.row.config", () => ctx.slots.register({
				name: "plugins.row.config",
				key: `${PLUGIN_NAME}#${PLUGIN_SLUG}`,
				locale: NS
			}, LoadoutConfigPage));
			ctx.inject(["uiConversation"], (scoped) => {
				for (const definition of turnSkillDefinitions) scoped.effect(() => scoped.uiConversation.events.register(definition), `dsh-loadout-manager: ${definition.kind}`);
				scoped.slots.inject("conversation.chat.turnTail", () => scoped.slots.register({
					name: "conversation.chat.turnTail",
					id: TURN_SKILLS_ID,
					order: 100,
					locale: NS
				}, TurnSkillsTail));
			});
		}
		const TURN_SKILLS_ID = "dsh-loadout-manager/turn-skills";
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
