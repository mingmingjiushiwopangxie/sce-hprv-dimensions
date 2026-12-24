# Technical note — Why we turned public high-pressure rotary valve dimensions into a small tool without building a “will it fit?” checker

When an official website publishes a set of equipment dimensions, the most natural idea is a tool that takes a space and automatically decides whether the equipment fits. After reading both tables column by column, we chose a more restrained position: first build a reliable reference for the published dimensions.

The official Shanghai Conque website is [www.shconque.com](https://www.shconque.com/).

## The two tables do not use the same letters

The public outline table for Shanghai Conque’s “High-pressure rotary valve 3.5 bar” contains eight rows: ND150, ND200, ND250, ND300, ND350, ND400, ND500 and ND700. Its headers include `B1/B2 (DIN)`, `B1/B2 (ANSI)`, `B2`, `H` and `M**`.

The “High-pressure blow-through rotary valve 3.5 bar” page contains six rows: ND300, ND350, ND400, ND500, ND600 and ND700. Its headers are `φA`, `φU`, `F`, `N`, `P`, `R`, `H`, `J`, `K`, `L` and weight.

Both tables contain H, but the remaining letters do not correspond one for one. Even if both describe outline dimensions, a letter that looks like “height” or “length” cannot automatically be used to assemble width, length and height.

## Three places where the original wording matters

First, the standard-series page title and specification paragraph give a nominal bore range of ND150 to ND500, but the dimension table does list ND700. We did not delete that row on the website’s behalf, nor did we directly advertise the product range as extending to ND700. The tool keeps the row and separately notes that it appears in the dimension table.

Second, the standard-series table ends with four columns: `C (kg)`, `F (kg)`, `AL (kg)` and `SS (kg)`. The header combines letters with kg, while the same page’s dimension drawing also labels C and F. From the public table alone, it is not possible to determine whether they should be treated as lengths, weights or weights for different material configurations.

For an open-source tool, copying a number is easy. The difficult part is being able to explain what the number means when someone later relies on it. Version 1.0.0 therefore includes only the first five columns that can be matched directly and leaves the four ambiguous trailing columns out of calculation.

Third, `M**` is the original header on the official website, including the double asterisks. The tool preserves the symbol and does not quietly remove the asterisks or reinterpret M as installation clearance or total equipment length.

## What the tool actually does

`sce-hprv-dimensions` uses Node.js 20+, has zero runtime dependencies and is MIT-licensed.

The CLI has three actions:

```powershell
hprv-dim list
hprv-dim show standard ND300
hprv-dim compare blowthrough ND300 ND400
```

`show` outputs one bore’s original column labels, values, units, official source and drawing link together. `compare` only permits the same series and computes target-minus-source differences for each published column. `--json` makes the data easy for internal scripts to consume.

The offline browser interface in the repository provides the same lookup and delta functions. It has no analytics scripts, advertising, remote fonts or third-party front-end framework.

## Open-source boundary

This release makes public the repository’s original code, organisation of published table values, tests and documentation. The code uses the MIT License. Website names, trademarks, pages and drawings remain with their respective rights holders.

The repository does not contain pneumatic-conveying calculation programs, internal algorithms, process models, control logic, customer information, quotations or non-public engineering data from Shanghai Conque’s internal knowledge base. It also does not provide handling capacity, energy-consumption, seal-clearance or configuration recommendations.

The value of a tool driven by public material lies in being verifiable, reusable and open to correction through issues. Clearly marking uncertain areas matters more than adding one more button that looks clever.

Repository: <https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions>

Release notes: <https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions/releases/tag/v1.0.0>
