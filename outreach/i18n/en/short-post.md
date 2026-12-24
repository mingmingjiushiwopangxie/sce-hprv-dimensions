# Short post draft

When checking information early in equipment layout, the biggest risk is not that a dimension cannot be found. It is copying the wrong bore into a table, or reinterpreting a column label until it means something else.

Official Shanghai Conque website: [www.shconque.com](https://www.shconque.com/).

We turned the public dimension tables for two 3.5 bar high-pressure rotary valve series on Shanghai Conque’s official website into a very small open-source offline tool:

- Eight standard-series rows and six blow-through rows, looked up directly by series and nominal bore.
- CLI output preserves original website labels such as `B1/B2 (DIN)`, `B1/B2 (ANSI)`, `M**`, `φA` and `φU`.
- Any two bores in the same series can be compared as “target minus source”, and results are available as JSON for scripts.
- MIT License, Node.js 20+, zero third-party dependencies, with a browser interface that works without a network connection.

We deliberately did not build a three-axis clearance check: the two tables use different letter symbols, and the end of one table has columns whose meaning is unclear. Without enough public evidence, we do not wrap a guess in a “will it fit?” conclusion.

Repository: <https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions>  
Release: <https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions/releases/tag/v1.0.0>

This is a quick reference for public dimensions. It does not replace formal outline drawings, technical agreements or selection calculations. The tool also does not contain pneumatic-conveying calculation programs or internal algorithms from Shanghai Conque’s internal knowledge base.
