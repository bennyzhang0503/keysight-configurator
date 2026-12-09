# Keysight 仪表选件配置与预览系统 (Keysight Configurator v2.9.0)

基于 Keysight 官方红黑设计风格的高性能仪表与软件选件配置与预览系统，包含 24 款旗舰仪表与软件套件、1,774 张完整选件卡片、100% 对应 Keysight 官方选件配置指南 PDF，支持**✨ 智能选型向导 (秒级多维匹配)**、中英双语切换、模块化 ES 架构、依赖冲突校验、跨步骤智能回溯导航、调试日志一键导出及 PDF/CSV 报告导出。

---

## 🚀 最新版本特性 (v2.9.0)

- **🧩 新增 PathWave 89600 VSA 矢量信号分析软件与订阅套装促销 (`5990-6386EN` & `3121-1120.EN`)**：
  - 完整 7 步 / 51 项软件与促销套装配置：全新 2025 U1+ 分级核心 (`89601201C` Advanced / `89601202C` Standard / `89601203C` Essentials / `89601200C` Legacy)、通用调制与 `ccEVM`/64 端口相干扩展、6G (`89601B6GC`)/5G NR/Wi-Fi 7/UWB/雷达/电子战/DVB-S2X/DOCSIS 4.0 全套解调应用。
  - 内置 2027 限时订阅套装促销（Pick-2 省 20% / Pick-3 省 25% / Pick-5 省 30%）：`89601C`–`89604C`、`89601BAXC`、`N7689BA5C`、`N7689EAZC/PAZC` 以及关联的 Signal Studio 与 X-Apps 优惠订阅套装；每张软件选件均支持选择授权类型 (Node-locked/Transportable/Floating/USB) 与期限。
  - 双原厂 PDF 联动直达：预览抽屉同步提供「查阅配置指南 (`5990-6386EN`)」与「🔥 订阅促销指南 (`3121-1120.EN`)」。

0. **📱 新增 FieldFox D 系列手持式分析仪全系 (14/18/26.5/32/44/50/54 GHz，官方指南 `3125-1447.EN`)**：
   - **FieldFox D 系列综合分析仪 (`N9916D/17D/18D/50D/51D/52D/53D`)**：7 步完整配置，覆盖 CAT + 全双端口 VNA + 120 MHz 实时频谱 (RTSA)、双 SFP+ 10GbE I/Q 流、5G NR FR2 OTA、干扰测向 (TDOA/AoA)、噪声系数、VDI 90 GHz 扩频模块及精密校准件。
   - **FieldFox D 系列信号分析仪 (`N9936D/37D/38D/60D/61D/62D/63D`)**：6 步完整配置，覆盖 10/40/120 MHz 带宽、全频段跟踪源 (Opt 220)、RTSA、5G/LTE OTA、EMI/EMF、Windows 上位机软件 (89601C/Surveyor 4D/WaveJudge/KSMS) 与毫米波扩频。

1. **✨ 智能选型向导 (Smart Instrument Selector)**：
   - **多维实时联合筛选**：
     - **仪表类别**：全部 (21款) / 信号与频谱分析仪 (9款) / 信号发生器 (9款) / 无线综合测试仪与收发信机 (3款)
     - **工作频率**：全部 / $\ge 6$ GHz / $\ge 13$ GHz / $\ge 20$ GHz / $\ge 32$ GHz / $\ge 40$ GHz / $\ge 50$ GHz / $\ge 67$ GHz / $\ge 110$ GHz (毫米波/太赫兹)
     - **分析/调制带宽**：全部 / $\ge 40$ MHz / $\ge 160$ MHz / $\ge 320$ MHz (Wi-Fi 7) / $\ge 500$ MHz / $\ge 1$ GHz / $\ge 2$ GHz / $\ge 4$ GHz / $\ge 8$ GHz (顶级带宽)
     - **通道数量**：任意 / 单通道 (1-Ch) / 双通道及以上 ($\ge 2$-Ch) / 4通道相干 (4-Ch)
     - **应用与软件场景 (多选叠加)**：5G NR/5G-Adv、Wi-Fi 7/6E、89600 VSA 矢量分析、雷达与脉冲、极低相位噪声、毫米波/太赫兹、多通道/MIMO、脉冲发生、传统模拟调制
   - **智能推荐卡片**：
     - 显示型号、中英文全称、官方分类与形态架构 (台式/PXIe/分布式机架)
     - 突出核心规格标签 (最高频率、最大带宽、通道配置)
     - 原厂核心能力与优势亮点清单 (3项关键优势)
     - 「🎯 立即前往配置」直达选件工作台，「📄 官方指南」直达原厂 PDF。
   - **全端自适应**：桌面端顶栏直观入口与手机移动端浮动操作按钮无缝适配。

2. **📦 全面覆盖 21 款 Keysight 核心信号分析仪与信号源/测试套件**：
   - **信号分析仪系列 (Signal Analyzers)**：
     - N9010B EXA (10 Hz - 44 GHz)
     - N9020B MXA (10 Hz - 50 GHz)
     - N9021B MXA (10 Hz - 50 GHz / 510 MHz BW)
     - N9030B PXA (10 Hz - 50 GHz / 510 MHz BW)
     - N9032B PXA (2 Hz - 55 GHz / 2 GHz RTSA BW)
     - N9040B UXA (10 Hz - 50 GHz / 1 GHz BW / 14.1" Screen)
     - N9042B UXA (2 Hz - 50 GHz / 110 GHz Ext / 4 GHz BW)
     - SA6210A XA5 (2 Hz - 32 GHz / 双通道 / 2 GHz BW)
     - SA6320A XA6 (2 Hz - 67 GHz / 8 GHz BW 顶级分析仪)
   - **信号发生器系列 (Signal Generators)**：
     - N5186A MXG 矢量 (9 kHz - 8.5 GHz / 4 通道 / 960 MHz BW)
     - N5182B MXG 矢量 (9 kHz - 6 GHz / 160 MHz BW)
     - N5183B MXG 微波模拟 (9 kHz - 40 GHz)
     - SG6311A PSG XG7 (9 kHz - 20 GHz / 2 通道计量级)
     - AP5021A G3 模拟 (9 kHz - 54 GHz)
     - AP5022A G3 模拟 (9 kHz - 54 GHz / 4 通道)
     - AP5041A 矢量 (100 kHz - 40 GHz / 2 GHz BW)
     - AP5042A G3 矢量 (100 kHz - 40 GHz / 4 通道 / 2 GHz BW)
     - M9484C VXG 矢量 (9 kHz - 54 GHz / 4 通道 / 2.5 GHz BW)
   - **收发信机与无线测试套件 (Transceivers & Wireless Test Sets)**：
     - M9415A VXT PXIe (380 MHz - 12 GHz / 1.2 GHz BW / VSG+VSA)
     - M9415B VXT PXIe (380 MHz - 20 GHz / 1.2 GHz BW / Analog BBIQ)
     - E6680E 无线测试套件 (Wi-Fi 6E/7/8 & 5G, 800 MHz BW)

3. **📄 21 款仪表官方 PDF 选件配置指南全量配套**：
   - 切换任意机型，顶栏与配置预览抽屉中的「官方配置指南」按钮均精准直达原厂 PDF。

---

## 📱 手机端访问指南

### 方案 1：GitHub Pages 免费公网 (随时随地 5G/4G/Wi-Fi 访问)
👉 **[https://bennyzhang0503.github.io/keysight-configurator](https://bennyzhang0503.github.io/keysight-configurator)**

### 方案 2：同局域网 / Wi-Fi 访问
将手机与电脑连接至同一 Wi-Fi 或局域网，在手机浏览器中打开：
- 局域网地址：`http://192.168.0.36:8080`
- 内网/VPN地址：`http://10.20.17.14:8080`

---

## 🛠️ 项目文件架构

```
keysight-configurator/
├── index.html                  # 响应式主界面 (包含顶栏、配置步骤、实时预览抽屉及日志 Modal)
├── styles.css                  # Keysight 品牌红黑主题与 Glassmorphism 设计系统
├── README.md                   # 项目使用与部署说明文档
├── docs/                       # 12 款仪表官方 PDF 选件配置指南
│   ├── n9010b_config_guide.pdf
│   ├── n9020b_config_guide.pdf
│   ├── n9021b_config_guide.pdf
│   ├── n9030b_config_guide.pdf
│   ├── n9032b_config_guide.pdf
│   ├── n9040b_config_guide.pdf
│   ├── n9042b_config_guide.pdf
│   ├── n5186a_config_guide.pdf
│   ├── n5182b_config_guide.pdf
│   ├── m9415a_config_guide.pdf
│   ├── m9415b_config_guide.pdf
│   └── e6680e_config_guide.pdf
└── js/
    ├── app.js                  # 应用主控制器 (多语言切换、日志交互、步骤记忆)
    ├── engine/
    │   └── ruleEngine.js       # 选件依赖校验与动态约束引擎
    ├── utils/
    │   ├── logger.js           # 操作日志记录器与错误捕获导出服务
    │   └── exportUtils.js      # PDF 打印报告、CSV 导出与 JSON 保存工具
    └── data/
        ├── index.js            # 12 款仪表主数据集聚合入口
        └── models/             # 12 款独立 ES 模块化仪表数据集
            ├── n9010bData.js
            ├── n9020bData.js
            ├── n9021bData.js
            ├── n9030bData.js
            ├── n9032bData.js
            ├── n9040bData.js
            ├── n9042bData.js
            ├── n5186aData.js
            ├── n5182bData.js
            ├── m9415aData.js
            ├── m9415bData.js
            └── e6680eData.js
```
