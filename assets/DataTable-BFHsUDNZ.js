import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-hCmrtg1J.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _}from"./DataTable.stories-CcyF7wIm.js";function v(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(i,{of:h}),`
`,(0,b.jsx)(t.h1,{id:`datatable`,children:`DataTable`}),`
`,(0,b.jsx)(t.p,{children:`A data grid built on AG Grid Community, with a toolbar (title, search, buttons, refresh), row actions, number formatting, and client-side or server-side pagination. It follows the kit's theme, dark mode included.`}),`
`,(0,b.jsx)(a,{language:`tsx`,dark:!0,code:`import { DataTable } from '@adhamaa/ui-kit/table'`}),`
`,(0,b.jsxs)(t.p,{children:[(0,b.jsx)(t.code,{children:`ag-grid-community`}),` and `,(0,b.jsx)(t.code,{children:`ag-grid-react`}),` are optional peer dependencies of the kit. Install them in apps that use the `,(0,b.jsx)(t.code,{children:`/table`}),` entry.`]}),`
`,(0,b.jsx)(s,{of:p}),`
`,(0,b.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,b.jsx)(t.h3,{id:`basic-usage`,children:`Basic usage`}),`
`,(0,b.jsxs)(t.p,{children:[(0,b.jsx)(t.code,{children:`data`}),` is the rows and `,(0,b.jsx)(t.code,{children:`columns`}),` is a list of AG Grid column definitions. Give rows a stable id with `,(0,b.jsx)(t.code,{children:`tableSettings.getRowId`}),`.`]}),`
`,(0,b.jsx)(t.pre,{children:(0,b.jsx)(t.code,{className:`language-tsx`,children:`type Pkg = { uuid: string; package_no: string; name: string; contract_amount: number }

<DataTable<Pkg>
  title="Packages"
  data={packages}
  columns={[
    { field: 'package_no', headerName: 'Package No.' },
    { field: 'name', headerName: 'Name', minWidth: 220 },
    { field: 'contract_amount', headerName: 'Contract Amount', type: 'currency' },
  ]}
  buttons={[{ label: 'Add package', icon: <PlusIcon />, onClick: openCreate }]}
  refresh={{ onClick: () => refetch(), isFetching }}
  tableSettings={{ getRowId: (p) => p.data.uuid }}
/>
`})}),`
`,(0,b.jsx)(t.h3,{id:`toolbar`,children:`Toolbar`}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`title`}),` on the left.`]}),`
`,(0,b.jsxs)(t.li,{children:[`A search box (`,(0,b.jsx)(t.code,{children:`hasFilters`}),`, on by default) that filters every column on the client, or calls `,(0,b.jsx)(t.code,{children:`onSearchChange`}),` on the server.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`buttons`}),` on the right. Each is `,(0,b.jsx)(t.code,{children:`{ label, onClick, icon, variant, disabled }`}),`, or `,(0,b.jsx)(t.code,{children:`{ type: 'custom', component }`}),` for your own.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`refresh`}),`, a button that spins while `,(0,b.jsx)(t.code,{children:`isFetching`}),`, and `,(0,b.jsx)(t.code,{children:`hasReport`}),`, a print button.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`createRowBtn`}),`, a button under the grid for adding a row.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`loading`}),` shows the grid's loading overlay on its own. `,(0,b.jsx)(t.code,{children:`refresh.isLoading`}),` does too, but it also adds the refresh button, which turns the toolbar on.`]}),`
`]}),`
`,(0,b.jsx)(t.h3,{id:`number-formatting`,children:`Number formatting`}),`
`,(0,b.jsxs)(t.p,{children:[`Set `,(0,b.jsx)(t.code,{children:`type`}),` on a column to format it: `,(0,b.jsx)(t.code,{children:`currency`}),` (Malaysian ringgit by default), `,(0,b.jsx)(t.code,{children:`percentage`}),` or `,(0,b.jsx)(t.code,{children:`number`}),`. Set `,(0,b.jsx)(t.code,{children:`numberFormatting`}),` in `,(0,b.jsx)(t.code,{children:`tableSettings`}),` to change the locale or currency.`]}),`
`,(0,b.jsxs)(t.p,{children:[`With `,(0,b.jsx)(t.code,{children:`tableSettings.autoFormatColumns`}),`, columns named like amounts, percentages or counts are formatted without a `,(0,b.jsx)(t.code,{children:`type`}),`, as SWIFTO did.`]}),`
`,(0,b.jsxs)(t.p,{children:[`The formatting is exported from `,(0,b.jsx)(t.code,{children:`@adhamaa/ui-kit/table`}),` for use outside the grid, like a totals card: `,(0,b.jsx)(t.code,{children:`formatQuantity(value, kind, numberFormatting?)`}),` formats one value as `,(0,b.jsx)(t.code,{children:`'currency'`}),`, `,(0,b.jsx)(t.code,{children:`'percentage'`}),` or `,(0,b.jsx)(t.code,{children:`'number'`}),`, and `,(0,b.jsx)(t.code,{children:`parseNumber(value)`}),` reads `,(0,b.jsx)(t.code,{children:`"RM 1,200.50"`}),` as `,(0,b.jsx)(t.code,{children:`1200.5`}),` (or `,(0,b.jsx)(t.code,{children:`null`}),`). `,(0,b.jsx)(t.code,{children:`quantitativeColumnTypes()`}),`, `,(0,b.jsx)(t.code,{children:`detectKind()`}),` and `,(0,b.jsx)(t.code,{children:`autoTypeColumns()`}),` are the column types and name guessing the table uses.`]}),`
`,(0,b.jsx)(s,{of:_}),`
`,(0,b.jsx)(t.h3,{id:`list-page-toolbar`,children:`List-page toolbar`}),`
`,(0,b.jsxs)(t.p,{children:[`The list pages lay the toolbar out in two rows: refresh, the page links and the record count on the first, with `,(0,b.jsx)(t.code,{children:`buttons`}),` on the right; then, under the divider, buttons on the left and tool icons on the right.`]}),`
`,(0,b.jsx)(s,{of:l}),`
`,(0,b.jsx)(t.pre,{children:(0,b.jsx)(t.code,{className:`language-tsx`,children:`<DataTable
  data={claims}
  columns={columns}
  refresh={{ onClick: refetch, isFetching }}
  hasFilters={false}
  buttons={[{ label: 'New claim', icon: <PlusIcon />, onClick: create }]}
  secondaryButtons={[{ label: 'Export', onClick: exportList }]}
  bulkActions={[
    { label: (count) => \`Delete \${count}\`, onClick: (rows) => remove(rows), danger: true },
  ]}
  tools={{ search: true, filter: true, columns: true, fullscreen: true }}
  tableSettings={{ paginationPosition: 'top', autoHeight: true, getRowId: (p) => p.data.uuid }}
/>
`})}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`tableSettings.paginationPosition: 'top'`}),` moves the page links and the record count to the start of the toolbar, after refresh. It works with server-side paging too.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`tools`}),` adds icon buttons, each off unless set:`,`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`search`}),`: an icon that opens into the search box, and closes again when it's left empty. It replaces the always-visible box, and searches the same way: AG Grid's quick filter on the client, `,(0,b.jsx)(t.code,{children:`onSearchChange`}),` on the server.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`filter`}),`: shows the row of column filters under the header. Hiding it clears the filters.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`columns`}),`: a menu of checkboxes to show and hide columns. A column inside a group is listed with its group ("Contract › Amount").`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`fullscreen`}),`: the table fills the window. Escape exits. It uses `,(0,b.jsx)(t.code,{children:`position: fixed`}),`, so inside an element with a CSS `,(0,b.jsx)(t.code,{children:`transform`}),`, `,(0,b.jsx)(t.code,{children:`filter`}),` or `,(0,b.jsx)(t.code,{children:`contain`}),` (an animated page wrapper, or the example frames on this page) it fills that element instead.`]}),`
`]}),`
`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`secondaryButtons`}),` are always shown at the start of the second row, in the grey `,(0,b.jsx)(t.code,{children:`default`}),` variant unless they set their own.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`bulkActions`}),` appear after them while rows are ticked. `,(0,b.jsx)(t.code,{children:`label`}),` gets the number of ticked rows, and `,(0,b.jsx)(t.code,{children:`onClick`}),` gets the rows. Setting them turns on checkbox selection, with the header checkbox ticking the current page, unless you set `,(0,b.jsx)(t.code,{children:`rowSelection`}),` yourself.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`tableSettings.autoHeight`}),` lets the grid grow with its rows instead of scrolling inside a fixed area, with no empty space under a short table.`]}),`
`]}),`
`,(0,b.jsx)(t.h3,{id:`row-actions`,children:`Row actions`}),`
`,(0,b.jsxs)(t.p,{children:[(0,b.jsx)(t.code,{children:`rowActions`}),` returns, for each row, the items and how to show them: `,(0,b.jsx)(t.code,{children:`type: 'tripleDot'`}),` for a ⋮ menu, or `,(0,b.jsx)(t.code,{children:`type: 'icon'`}),` for one icon button per action. They sit in a column pinned to the right. `,(0,b.jsx)(t.code,{children:`rowActions`}),` can be an inline arrow: a new function on each render doesn't close an open menu.`]}),`
`,(0,b.jsx)(s,{of:d}),`
`,(0,b.jsx)(t.pre,{children:(0,b.jsx)(t.code,{className:`language-tsx`,children:`rowActions={({ rowData }) => ({
  options: { type: 'tripleDot' },
  items: [
    { label: 'Open', onClick: () => navigate(\`/packages/\${rowData.uuid}\`) },
    { label: 'Delete', danger: true, onClick: () => confirmDelete(rowData) },
  ],
})}
`})}),`
`,(0,b.jsx)(t.h3,{id:`server-side-paging-and-search`,children:`Server-side paging and search`}),`
`,(0,b.jsxs)(t.p,{children:[`With `,(0,b.jsx)(t.code,{children:`serverSide: true`}),`, the table shows `,(0,b.jsx)(t.code,{children:`data`}),` as the current page and asks you for others:`]}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`totalRows`}),`: the total on the server.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`currentPage`}),` and `,(0,b.jsx)(t.code,{children:`onPageChange`}),`: pages start at `,(0,b.jsx)(t.strong,{children:`0`}),` here (unlike `,(0,b.jsx)(t.code,{children:`Pagination`}),`, which starts at 1).`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`onSearchChange`}),`: the search text, debounced by `,(0,b.jsx)(t.code,{children:`searchDebounceMs`}),` (500 by default).`]}),`
`]}),`
`,(0,b.jsx)(s,{of:u}),`
`,(0,b.jsx)(t.h3,{id:`selection-and-totals`,children:`Selection and totals`}),`
`,(0,b.jsxs)(t.p,{children:[(0,b.jsx)(t.code,{children:`rowSelection`}),` (`,(0,b.jsx)(t.code,{children:`'single'`}),`, `,(0,b.jsx)(t.code,{children:`'multiple'`}),`, or AG Grid's options) adds checkboxes, and `,(0,b.jsx)(t.code,{children:`onSelectionChanged`}),` reports them. `,(0,b.jsx)(t.code,{children:`pinnedBottomRowData`}),` pins rows to the bottom, for totals.`]}),`
`,(0,b.jsx)(s,{of:g}),`
`,(0,b.jsx)(t.h3,{id:`size`,children:`Size`}),`
`,(0,b.jsxs)(t.p,{children:[`By default the grid is capped at 62% of the viewport height (`,(0,b.jsx)(t.code,{children:`tableContainerMaxHeight`}),`). Set `,(0,b.jsx)(t.code,{children:`height`}),` for a fixed height, `,(0,b.jsx)(t.code,{children:`autoHeight`}),` to let it grow with its rows, or turn off `,(0,b.jsx)(t.code,{children:`pagination`}),` to show every row.`]}),`
`,(0,b.jsx)(t.h3,{id:`anything-else`,children:`Anything else`}),`
`,(0,b.jsxs)(t.p,{children:[(0,b.jsx)(t.code,{children:`gridRef`}),` gives you the AG Grid API (`,(0,b.jsx)(t.code,{children:`gridRef.current.api`}),`). `,(0,b.jsx)(t.code,{children:`tableSettings.gridOptions`}),` passes any other AG Grid option, last, so it wins. For cell editing, see `,(0,b.jsx)(t.code,{children:`editType`}),`, `,(0,b.jsx)(t.code,{children:`onCellValueChanged`}),`, and the `,(0,b.jsx)(t.code,{children:`NumberCellEditor`}),` and `,(0,b.jsx)(t.code,{children:`TextCellEditor`}),` from `,(0,b.jsx)(t.code,{children:`@adhamaa/ui-kit/table`}),`.`]}),`
`,(0,b.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,b.jsx)(o,{of:h}),`
`,(0,b.jsx)(t.h3,{id:`tablesettings`,children:`tableSettings`}),`
`,(0,b.jsxs)(t.table,{children:[(0,b.jsx)(t.thead,{children:(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.th,{children:`Setting`}),(0,b.jsx)(t.th,{children:`Default`}),(0,b.jsx)(t.th,{children:`Description`})]})}),(0,b.jsxs)(t.tbody,{children:[(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`pagination`})}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`true`})}),(0,b.jsx)(t.td,{children:`Split rows into pages`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`paginationPosition`})}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`'bottom'`})}),(0,b.jsxs)(t.td,{children:[(0,b.jsx)(t.code,{children:`'top'`}),` puts the page links and record count in the toolbar`]})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`autoHeight`})}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`false`})}),(0,b.jsx)(t.td,{children:`The grid grows with its rows`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`paginationPageSize`})}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`20`})}),(0,b.jsx)(t.td,{children:`Rows a page`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`tableContainerMaxHeight`})}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`true`})}),(0,b.jsx)(t.td,{children:`Cap the grid at 62% of the viewport height`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`height`})}),(0,b.jsx)(t.td,{children:`—`}),(0,b.jsx)(t.td,{children:`Fixed grid height, any CSS length. Overrides the cap`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`getRowId`})}),(0,b.jsx)(t.td,{children:`—`}),(0,b.jsx)(t.td,{children:`Stable row ids, so updates keep selection and scroll`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsxs)(t.td,{children:[(0,b.jsx)(t.code,{children:`rowSelection`}),`, `,(0,b.jsx)(t.code,{children:`onSelectionChanged`})]}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`false`})}),(0,b.jsx)(t.td,{children:`Row selection`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsxs)(t.td,{children:[(0,b.jsx)(t.code,{children:`enableSorting`}),` / `,(0,b.jsx)(t.code,{children:`enableFiltering`})]}),(0,b.jsxs)(t.td,{children:[(0,b.jsx)(t.code,{children:`true`}),` / `,(0,b.jsx)(t.code,{children:`false`})]}),(0,b.jsx)(t.td,{children:`Column sorting and AG Grid column filters`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`showRowNumbers`})}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`true`})}),(0,b.jsx)(t.td,{children:`A "No." column with the row number`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsxs)(t.td,{children:[(0,b.jsx)(t.code,{children:`rowHeight`}),`, `,(0,b.jsx)(t.code,{children:`headerHeight`})]}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`45`})}),(0,b.jsx)(t.td,{children:`Heights in px`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsxs)(t.td,{children:[(0,b.jsx)(t.code,{children:`serverSide`}),`, `,(0,b.jsx)(t.code,{children:`totalRows`}),`, `,(0,b.jsx)(t.code,{children:`currentPage`}),`, `,(0,b.jsx)(t.code,{children:`onPageChange`})]}),(0,b.jsx)(t.td,{children:`—`}),(0,b.jsx)(t.td,{children:`Server-side paging (pages start at 0)`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsxs)(t.td,{children:[(0,b.jsx)(t.code,{children:`onSearchChange`}),`, `,(0,b.jsx)(t.code,{children:`searchDebounceMs`}),`, `,(0,b.jsx)(t.code,{children:`initialSearchValue`})]}),(0,b.jsxs)(t.td,{children:[`— / `,(0,b.jsx)(t.code,{children:`500`})]}),(0,b.jsx)(t.td,{children:`Search`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`pinnedBottomRowData`})}),(0,b.jsx)(t.td,{children:`—`}),(0,b.jsx)(t.td,{children:`Rows pinned to the bottom`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsxs)(t.td,{children:[(0,b.jsx)(t.code,{children:`autoFormatColumns`}),`, `,(0,b.jsx)(t.code,{children:`numberFormatting`})]}),(0,b.jsx)(t.td,{children:`—`}),(0,b.jsx)(t.td,{children:`Number formatting`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsxs)(t.td,{children:[(0,b.jsx)(t.code,{children:`editType`}),`, `,(0,b.jsx)(t.code,{children:`singleClickEdit`}),`, `,(0,b.jsx)(t.code,{children:`onCellValueChanged`}),`…`]}),(0,b.jsx)(t.td,{children:`—`}),(0,b.jsx)(t.td,{children:`Editing`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`gridOptions`})}),(0,b.jsx)(t.td,{children:`—`}),(0,b.jsx)(t.td,{children:`Any other AG Grid option`})]})]})]}),`
`,(0,b.jsx)(t.h2,{id:`theming-and-styling`,children:`Theming and styling`}),`
`,(0,b.jsxs)(t.p,{children:[`The grid uses an AG Grid theme built from the kit's CSS variables, so it follows the app's theme and colour scheme. Use `,(0,b.jsx)(t.code,{children:`createAgGridTheme()`}),` for your own variant, or pass AG Grid's own `,(0,b.jsx)(t.code,{children:`theme`}),`. The tokens `,(0,b.jsx)(t.code,{children:`tableHeader`}),`, `,(0,b.jsx)(t.code,{children:`tableHeaderForeground`}),` and `,(0,b.jsx)(t.code,{children:`tableRowHover`}),` style the header and row hover.`]}),`
`,(0,b.jsxs)(t.p,{children:[(0,b.jsx)(t.code,{children:`classNames`}),` adds classes to the toolbar's parts (`,(0,b.jsx)(t.code,{children:`toolbar`}),`, `,(0,b.jsx)(t.code,{children:`toolbarEnd`}),`, `,(0,b.jsx)(t.code,{children:`title`}),`, `,(0,b.jsx)(t.code,{children:`search`}),`, `,(0,b.jsx)(t.code,{children:`searchAction`}),`, `,(0,b.jsx)(t.code,{children:`secondaryToolbar`}),`, `,(0,b.jsx)(t.code,{children:`tools`}),`), and `,(0,b.jsx)(t.code,{children:`className`}),` to the wrapper.`]}),`
`,(0,b.jsxs)(t.table,{children:[(0,b.jsx)(t.thead,{children:(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.th,{children:`CSS variable`}),(0,b.jsx)(t.th,{children:`Default`}),(0,b.jsx)(t.th,{children:`What it sets`})]})}),(0,b.jsxs)(t.tbody,{children:[(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`--kit-table-divider-color`})}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`--ui-border`})}),(0,b.jsx)(t.td,{children:`The line under the toolbar`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`--kit-table-divider-width`})}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`1px`})}),(0,b.jsx)(t.td,{children:`Its thickness`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`--kit-table-fullscreen-z`})}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`40`})}),(0,b.jsx)(t.td,{children:`The z-index of the fullscreen table`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`--kit-table-focus-ring`})}),(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`--ui-ring-border`})}),(0,b.jsx)(t.td,{children:`The box around the focused cell, shown while the keyboard is in use`})]})]})]}),`
`,(0,b.jsx)(t.h2,{id:`translation`,children:`Translation`}),`
`,(0,b.jsxs)(t.p,{children:[(0,b.jsx)(t.code,{children:`labels`}),` replaces the built-in text: `,(0,b.jsx)(t.code,{children:`search`}),`, `,(0,b.jsx)(t.code,{children:`clearSearch`}),`, `,(0,b.jsx)(t.code,{children:`refresh`}),`, `,(0,b.jsx)(t.code,{children:`report`}),`, `,(0,b.jsx)(t.code,{children:`rowNumber`}),`, `,(0,b.jsx)(t.code,{children:`rowActions`}),`, `,(0,b.jsx)(t.code,{children:`showFilters`}),`, `,(0,b.jsx)(t.code,{children:`hideFilters`}),`, `,(0,b.jsx)(t.code,{children:`columns`}),`, `,(0,b.jsx)(t.code,{children:`fullscreen`}),`, `,(0,b.jsx)(t.code,{children:`exitFullscreen`}),`, and `,(0,b.jsx)(t.code,{children:`records`}),`, a function that writes the record summary ("Record 1 to 20 out of 57" by default).`]}),`
`,(0,b.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,b.jsxs)(t.p,{children:[`AG Grid provides grid keyboard navigation (arrow keys between cells, Enter to edit) and ARIA grid roles. The kit's toolbar controls are named: the search box is "Search list", and the refresh and print buttons are named after what they do. Row action menus are named with `,(0,b.jsx)(t.code,{children:`labels.rowActions`}),`. Clicking a cell draws no box around it; moving between cells with the arrow keys does, so keyboard users can see where they are.`]}),`
`,(0,b.jsx)(s,{of:m}),`
`,(0,b.jsx)(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,b.jsx)(t.p,{children:(0,b.jsx)(t.strong,{children:`Do`})}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsx)(t.li,{children:`Keep the row's main action obvious: make the key column a link, or put Open first in the row actions.`}),`
`,(0,b.jsx)(t.li,{children:`Use server-side paging for more than a few thousand rows.`}),`
`]}),`
`,(0,b.jsx)(t.p,{children:(0,b.jsx)(t.strong,{children:`Don't`})}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsx)(t.li,{children:`Don't show more than about eight columns. Hide the rest or put them on the detail page.`}),`
`]}),`
`,(0,b.jsx)(t.h2,{id:`related`,children:`Related`}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.strong,{children:`Pagination`}),`: for lists that aren't tables.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.strong,{children:`EmptyState`}),`: for a table with no rows yet.`]}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.strong,{children:`ActionMenu`}),`: the row ⋮ menu.`]}),`
`]})]})}function y(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,b.jsx)(t,{...e,children:(0,b.jsx)(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=t(),r(),c(),f()})))()}x();export{y as default};