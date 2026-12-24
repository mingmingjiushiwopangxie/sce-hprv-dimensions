# SCE HPRV Dimensions

**把上海科全官网公开的两类 3.5 bar 高压旋转阀外形尺寸，做成可离线查阅、可脚本调用、可逐项复核的小工具。**

`sce-hprv-dimensions` 收录 [高压旋转阀 3.5 bar](https://www.shconque.com/a/p-621523480) 与 [高压底吹式旋转阀 3.5 bar](https://www.shconque.com/a/p-621523484) 两张官网外形尺寸表。它提供公称口径筛选、单个档位字段查看，以及同一系列任意两个档位的数值差。运行时零第三方依赖，不需要联网。

> 这是公开尺寸速查工具，不是安装净空筛选器、选型计算器或报价工具。不同字母不能仅凭名称相近就拼成宽、长、高。采购、制造和安装前以最新正式外形图、技术协议与厂家确认为准。

## 它解决什么问题

高压旋转阀官网资料把标准系列与底吹式系列放在不同页面，两页的字段符号不同。工程沟通中经常只需要先确认一件事：某个口径在官网公开表里列了哪些尺寸，从一个小档位换到大档位时哪些公开数字发生变化。

本工具把这个动作做成三个可复现步骤：

1. `list` 列出官网原表行值与原始列名。
2. `show` 查一个系列、一个口径的全部已纳入字段与来源链接。
3. `compare` 对同系列、同一表头下的数值做“目标减起始”的差值。

浏览器界面提供同样的查阅、差值和完整表格，可离线打开，页面没有统计、广告、远程字体或第三方脚本。

## 公开数据范围

### 高压旋转阀 3.5 bar

来源：<https://www.shconque.com/a/p-621523480>，官方外形尺寸图：<https://www.shconque.com/img/fix-20261102/d2-69fcb158d070c8b8.png>。

| 口径 | 英制 | B1/B2 (DIN) / mm | B1/B2 (ANSI) / mm | B2 / mm | H / mm | M** / mm |
|---|---:|---:|---:|---:|---:|---:|
| ND150 | 6" | 166 | 155 | 360 | 480 | 340 |
| ND200 | 8" | 211 | 205 | 450 | 520 | 350 |
| ND250 | 10" | 270 | 255 | 500 | 640 | 390 |
| ND300 | 12" | 320 | 306 | 600 | 710 | 475 |
| ND350 | 14" | 355 | 350 | 750 | 760 | 545 |
| ND400 | 16" | 408 | 400 | 800 | 810 | 610 |
| ND500 | 20" | 498 | 450 | 970 | 860 | 675 |
| ND700 | 28" | 700 | 680 | 1140 | 1380 | 880 |

口径、英制与数值逐项取官网表格。`B1/B2 (DIN)`、`B1/B2 (ANSI)`、`M**` 等表头原样保留，工具不替官网重新命名或推算含义。

两处官网原文需要一起看：

- 页面标题和规格段落的公称口径写 ND150 至 ND500，但尺寸表实际还列了 ND700。工具保留 ND700，并在单独查看时显示这条范围提示。
- 同页尺寸表尾部还有 `C (kg)`、`F (kg)`、`AL (kg)`、`SS (kg)` 四列。其表头同时出现字母和 kg，而图中也有 C、F 字母，释义不够明确。本工具不把四列当作长度或重量参与计算，也不在类型化数据中收录，避免把歧义包装成结论。

### 高压底吹式旋转阀 3.5 bar

来源：<https://www.shconque.com/a/p-621523484>，官方外形尺寸图：<https://www.shconque.com/img/blow-through-rotary-valve-2.png>。

| 口径 | 英制 | φA | φU | F | N | P | R | H | J | K | L | 重量 / kg |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ND300 | 12" | 318 | 100 | 107 | 225 | 280 | 18 | 560 | 340 | 410 | 585 | 340 |
| ND350 | 14" | 360 | 125 | 108 | 245 | 330 | 23 | 620 | 385 | 425 | 585 | 565 |
| ND400 | 16" | 410 | 150 | 177 | 315 | 375 | 23 | 715 | 415 | 490 | 600 | 686 |
| ND500 | 20" | 516 | 175 | 180 | 500 | 505 | 28 | 810 | 490 | 605 | 690 | 1042 |
| ND600 | 24" | 610 | 200 | 190 | 655 | 540 | 30 | 955 | 556 | 670 | 810 | 1786 |
| ND700 | 28" | 710 | 250 | 261 | 735 | 675 | 33 | 1200 | 710 | 875 | 960 | 3050 |

除重量单位为 kg 外，其余字段单位为 mm。符号按官网原字形记录。这里的表头只用于标注原表列，不代表本工具为每个字母建立了跨型号、跨系列的安装几何解释。

取值日期为 2026-12-24，UTC 快照时间为 `2026-12-24T02:06:20Z`。两张官方尺寸图的远程文件哈希已与本地留档副本逐一核对一致。详见 [docs/SOURCES.md](./docs/SOURCES.md)。

## 快速开始

需要 Node.js 20 或更高版本。运行与测试均不安装第三方 npm 包。

```powershell
git clone https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions.git
cd sce-hprv-dimensions
npm test
node .\bin\hprv-dim.js list
node .\bin\hprv-dim.js show standard ND300
node .\bin\hprv-dim.js compare standard ND300 ND400
```

### 命令行

```text
hprv-dim list [--series <id>] [--bore <bore>] [--json]
hprv-dim show <series> <bore> [--json]
hprv-dim compare <series> <fromBore> <toBore> [--json]
hprv-dim --help
hprv-dim --version
```

系列 id 是 `standard` 与 `blowthrough`。口径可写成 `ND300`、`nd-300` 或 `300`；输出统一为 `ND300`。`--json` 适合脚本、数据校验或内部文档生成。有效结果退出码为 `0`，参数、系列、口径或选项错误退出码为 `2`。

示例：

```console
$ hprv-dim show blowthrough 500
高压底吹式旋转阀 3.5 bar — ND500 (20")
Source: https://www.shconque.com/a/p-621523484
Drawing: https://www.shconque.com/img/blow-through-rotary-valve-2.png
φA: 516 mm
φU: 175 mm
F: 180 mm
N: 500 mm
P: 505 mm
R: 28 mm
H: 810 mm
J: 490 mm
K: 605 mm
L: 690 mm
重量: 1042 kg
Published labels and values only. Final drawings govern.
```

```console
$ hprv-dim compare standard ND300 ND400
高压旋转阀 3.5 bar: ND300 -> ND400 (to minus from)
B1/B2 (DIN): +88 mm
B1/B2 (ANSI): +94 mm
B2: +200 mm
H: +100 mm
M**: +135 mm
Numeric deltas between published columns only. They are not fit or selection advice; final drawings govern.
```

负号表示目标档位该列更小；0 表示官网两行该列相同。`compare` 只允许同一系列，避免把两张定义不同的表强行对齐。

### 浏览器界面

```powershell
npm start
# 打开 http://127.0.0.1:8000/
```

页面可切换两个系列、逐档查看公开字段、显示官网来源，并可把同系列任意两档的差值写入 URL 查询参数，便于把同一个查阅状态发给同事复核。页面也可作为静态文件托管；所有模块与样式都在本仓库内。

### 作为库使用

```js
import { SERIES } from "./src/models.js";
import { compareRows, getRow } from "./src/dimensions.js";

const { series, row } = getRow("blowthrough", "ND500");
console.log(series.name, row.phiAMm, row.weightKg);

const comparison = compareRows("standard", "ND300", "ND400");
console.log(comparison.deltas);
// { b1B2DinMm: 88, b1B2AnsiMm: 94, b2Mm: 200, hMm: 100, mDoubleStarMm: 135 }
```

数据对象已冻结，查询函数不读网络、文件、环境变量或系统时间。

## 为什么不做“输入净空就判断能不能装下”

除粉器 XD 工具能比较宽、长、高，是因为官网同一组型号明确给出了三轴外形。这里的两张高压旋转阀表使用 B1/B2、φA、φU、F、N、P、R、H、J、K、L、M** 等原表符号，适用系列和字段集合也不同。把其中任意三个字母不加说明地叫作宽、长、高，会产生看似精确却无法由官网原文证明的判断。

因此本版只做可被原文逐项核对的查询和同列差值。未来若有新的官方公开资料明确给出完整安装包络和适用条件，可以另开版本讨论，但不应从现有表格猜测。

本仓库不包含上海科全知识库里的气力输送计算程序、内部算法、工艺模型、控制逻辑、客户资料、报价或未公开工程数据。也不收录官网其他段落中的处理能力、选型建议、间隙、能耗或控制参数。

## 质量与复核

```powershell
npm test
```

当前 16 项测试覆盖：两页表值逐行固定基线、14 行与列数、冻结数据、来源 URL、ND700 表注、歧义列不进入类型化字段、系列/口径归一化、跨系列拒绝、全表与筛选、同系列正负差值、CLI 文本/JSON、退出码和版本一致性。

复核顺序：打开两条官方 URL → 对照表格原文与官方尺寸图 → 检查 `src/models.js` 基线 → 运行 `npm test` → 运行 `node .\bin\hprv-dim.js list --json`。官网若改动，保留旧版本并发布新版本，不静默改值。

## 数据存档与引用

本工具依据的两张官网公开尺寸表已整理为独立的结构化数据快照并存档到 Zenodo：

- 本版本记录：<https://zenodo.org/records/25586645>
- 本版本 DOI：10.5281/zenodo.25586645
- 所有版本 DOI：10.5281/zenodo.25586644

数据存档包含标准系列 8 行与底吹式系列 6 行的公开尺寸 CSV、来源清单、数据清单、自动校验报告、构建与校验脚本、CC BY 4.0 许可证及 SHA-256 校验和。它不包含官网全文、图片文件、客户资料、知识库气力输送计算程序或内部算法。数据与随附脚本采用 CC BY 4.0；本仓库代码采用 MIT License。

## 参与、许可与安全

欢迎补充公开来源变更、测试、无障碍与文档。提交尺寸修改前，请附公开官方 URL、访问日期和表项证据；不要提交客户图纸、报价、账号、内部程序或未公开参数。详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

代码、文档与仓库原创内容采用 [MIT License](./LICENSE)。官网页面、名称、商标与图纸归各自权利人；本项目仅为公开信息整理，不代表官网或第三方的认可。

## English summary

`sce-hprv-dimensions` is a zero-dependency Node.js and browser reference for two publicly documented SCE 3.5 bar high-pressure rotary valve series. It preserves the exact published column labels, supports lookup by series and nominal bore, and computes numeric target-minus-source deltas inside the same series. It deliberately does not reinterpret ambiguous columns as width, length and height, and it is not a fit, selection, performance or pricing tool. Run `npm test`, `node ./bin/hprv-dim.js --help`, or `npm start`.
