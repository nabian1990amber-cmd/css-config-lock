const e=`/* 定制功能锁定配置页样式 */

/* console-list-body 是列表页必选容器 */
.css-lock-config-list-body {
  /* 左侧容器 flex 对齐 */
  .tea-justify-grid__col--left {
    display: flex;
    align-items: center;
  }
}

/* 列头筛选 —— 属性名 + 筛选图标 横排同行 */
.css-lock-col-filter {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.css-lock-col-filter-title {
  font-weight: 600;
  line-height: 1.4;
  font-size: 12px;
  white-space: nowrap;
}

/* 列头筛选器：隐藏placeholder文字（"请选择"），只保留漏斗图标 */
.css-lock-col-filter .tea-select-multiple .tea-select__text-placeholder,
.css-lock-col-filter .tea-select-multiple .tea-select__placeholder,
.css-lock-col-filter .tea-select-multiple__placeholder,
.css-lock-col-filter .tea-select-multiple .tea-select-multiple__placeholder-text,
.css-lock-col-filter .tea-select-multiple[title="请选择"],
.css-lock-col-filter .tea-select-multiple > .tea-select__inner > span:first-child:not(.tea-tag) {
  display: none !important;
  visibility: hidden !important;
  opacity: 0 !important;
  width: 0 !important;
  overflow: hidden !important;
}

/* 筛选器最小宽度，确保只显示图标时不会塌陷 */
.css-lock-col-filter .tea-select-multiple {
  min-width: 24px;
}

/* 添加弹窗 - 增加高度 */
.css-lock-config-add-modal .tea-modal__body {
  min-height: 520px;
}

/* 添加弹窗 - 功能点网格布局（一行3~4个） */
.css-lock-config-feature-list {
  padding: 4px 0;
}

.css-lock-config-feature-grid {
  display: grid !important;
  grid-template-columns: repeat(4, auto);
  gap: 8px 24px;
}

.css-lock-config-feature-grid label,
.css-lock-config-feature-grid .tea-checkbox {
  white-space: nowrap;
}

/* 备注列截断 */
.css-lock-config-remark {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;export{e as default};
