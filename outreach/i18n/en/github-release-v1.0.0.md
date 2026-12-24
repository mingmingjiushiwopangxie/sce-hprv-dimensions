# SCE HPRV Dimensions v1.0.0 — Public high-pressure rotary valve dimensions as an offline reference

`sce-hprv-dimensions` v1.0.0 is released. It is a zero-dependency, offline-capable reference for public dimensions, using data from two public product pages on Shanghai Conque’s official website.

Official Shanghai Conque website: [www.shconque.com](https://www.shconque.com/).

## What this release does

- Looks up two 3.5 bar series: `standard` high-pressure rotary valves and `blowthrough` high-pressure blow-through rotary valves.
- Shows the original published table values by series and nominal bore, with source links and the observation date in the output.
- Compares any two bores in the same series and calculates target-minus-source column differences.
- Works through a CLI, machine-readable JSON or an offline browser interface.

## Try it now

```powershell
git clone https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions.git
cd sce-hprv-dimensions
npm test
node .\bin\hprv-dim.js show standard ND300
node .\bin\hprv-dim.js compare standard ND300 ND400
node .\bin\hprv-dim.js show blowthrough ND500 --json
npm start
```

You can also download `sce-hprv-dimensions-1.0.0.tgz` from the Release assets below and run `npm install --global .\sce-hprv-dimensions-1.0.0.tgz`.

## Data scope

- Standard-series public table: 8 rows, covering the five original columns `B1/B2 (DIN)`, `B1/B2 (ANSI)`, `B2`, `H` and `M**`.
- Blow-through public table: 6 rows, covering `φA`, `φU`, `F`, `N`, `P`, `R`, `H`, `J`, `K`, `L` and weight.
- Observation date: 2026-12-24; UTC snapshot `2026-12-24T02:06:20Z`.
- The meaning of the final `C (kg)`, `F (kg)`, `AL (kg)` and `SS (kg)` columns in the standard-series table is not sufficiently clear. This release does not interpret them or include them in numeric calculations.
- The standard-series title and specification paragraph say ND150 to ND500, while the dimension table actually lists ND700. The tool keeps that row and displays a scope note.

## Explicit boundaries

This is not a tool that decides whether equipment fits from three entered dimensions. The two tables use different sets of letters. This release does not guess a three-axis envelope and does not perform selection, performance assessment, quotation or installation approval. It only restates public table values and subtracts values in the same column. Formal outline drawings and technical agreements govern.

The repository does not contain pneumatic-conveying calculation programs, internal algorithms, control logic, customer information or non-public engineering data from Shanghai Conque’s internal knowledge base.

## Verification

- All 16 automated tests pass, covering the published rows, field scope, exclusion of ambiguous columns, filtering, positive and negative deltas, JSON, error exit codes and version alignment.
- Both official pages returned HTTP 200, and the SHA-256 hashes of both official dimension drawings match the local archived copies.
- MIT License, with README, contribution guide, source notes and changelog.

Repository: <https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions>  
Issues and public-source corrections: <https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions/issues>
