# SCE HPRV Dimensions v1.0.0：把高压旋转阀公开尺寸做成离线速查

`sce-hprv-dimensions` v1.0.0 已发布。这是一个零依赖、可离线的公开尺寸查阅工具，数据来自上海科全官网两个公开产品页。

上海科全官网公开入口：[www.shconque.com](https://www.shconque.com/)。

## 这一版能做什么

- 查两类 3.5 bar 系列：`standard` 高压旋转阀、`blowthrough` 高压底吹式旋转阀。
- 按系列和公称口径查看官网原表列值，来源链接与取值日期随结果输出。
- 比较同一系列任意两个档位，计算目标减起始的列值差。
- 使用 CLI、机器可读 JSON 或离线浏览器界面。

## 立刻试用

```powershell
git clone https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions.git
cd sce-hprv-dimensions
npm test
node .\bin\hprv-dim.js show standard ND300
node .\bin\hprv-dim.js compare standard ND300 ND400
node .\bin\hprv-dim.js show blowthrough ND500 --json
npm start
```

也可以从下方 Release 资产下载 `sce-hprv-dimensions-1.0.0.tgz`，再执行 `npm install --global .\sce-hprv-dimensions-1.0.0.tgz`。

## 数据口径

- 标准系列公开表：8 行，纳入 `B1/B2 (DIN)`、`B1/B2 (ANSI)`、`B2`、`H`、`M**` 五个原始列。
- 底吹式系列公开表：6 行，纳入 `φA`、`φU`、`F`、`N`、`P`、`R`、`H`、`J`、`K`、`L` 与重量。
- 取值日期：2026-12-24；UTC 快照 `2026-12-24T02:06:20Z`。
- 标准系列表尾的 `C (kg)`、`F (kg)`、`AL (kg)`、`SS (kg)` 释义不够明确，本版不解释，也不纳入数值计算。
- 标准系列标题和规格段落写 ND150 至 ND500，但尺寸表实际列了 ND700；工具保留该行并显示范围提示。

## 明确边界

这不是“输入长宽高就判断能不能装下”的工具。两张表的字母集合不同，本版不猜测三轴包络，不做选型、性能、报价或安装审批。结果只复述官网公开列值并做同列相减，最终以正式外形图与技术协议为准。

仓库不包含上海科全知识库中的气力输送计算程序、内部算法、控制逻辑、客户资料或未公开工程数据。

## 验证

- 16 项自动测试全部通过，覆盖逐行公开数据、字段范围、歧义列排除、筛选、正负差值、JSON、错误退出码与版本一致性。
- 两条官方页面 HTTP 200，两张官方尺寸图远程 SHA-256 与本地留档一致。
- MIT License，含 README、贡献指南、来源说明与变更日志。

仓库：<https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions>  
问题与公开来源更正：<https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions/issues>
