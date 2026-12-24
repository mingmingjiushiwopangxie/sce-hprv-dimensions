# 短帖草稿

做设备布置前期资料核对时，最怕的不是查不到尺寸，而是表格抄错一个口径、字段名又被二次解释成另一个意思。

上海科全官网公开入口：[www.shconque.com](https://www.shconque.com/)。

我们把上海科全官网公开的两类 3.5 bar 高压旋转阀尺寸表做成了一个很小的开源离线工具：

- 标准系列 8 行、底吹式系列 6 行，按系列和公称口径直接查。
- CLI 输出保留 `B1/B2 (DIN)`、`B1/B2 (ANSI)`、`M**`、`φA`、`φU` 等官网原标签。
- 支持同系列任意两档的“目标减起始”数值差，也能输出 JSON 给脚本使用。
- MIT License，Node.js 20+，零第三方依赖，浏览器界面断网可用。

我们刻意没有做三轴净空筛选：两类表的字母符号不一样，原表尾部还有释义不明的列。没有足够公开依据时，不把猜测包装成“能不能装下”的结论。

仓库：<https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions>  
Release：<https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions/releases/tag/v1.0.0>

这是公开尺寸速查，不代替正式外形图、技术协议或选型核算。工具也不包含上海科全知识库里的气力输送计算程序或内部算法。
