// Keysight Instruments Catalog & Metadata for Smart Selection & Filtering
// Covers all 21 models with quantitative specs, tags, and bilingual highlights

export const INSTRUMENT_CATALOG = [
  // ==========================================
  // 1. SIGNAL ANALYZERS (9 models)
  // ==========================================
  {
    id: "SA6320A",
    name: "SA6320A XA6 Signal Analyzer",
    chineseName: "SA6320A XA6 旗舰信号分析仪",
    category: "analyzer",
    categoryNameZh: "信号与频谱分析仪",
    categoryNameEn: "Signal & Spectrum Analyzer",
    maxFreqGHz: 67.0,
    freqRangeText: "2 Hz - 67 GHz (可扩展至 110 GHz)",
    maxBwMHz: 8000,
    bwText: "40 MHz 标配 / 最高可扩至 8 GHz",
    channels: 1,
    channelsText: "1 通道 (支持外扩相位相干)",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "vsa", "radar", "phase_noise", "mmwave"],
    badgeZh: "顶级 8 GHz 带宽 / 67 GHz 频率",
    badgeEn: "Flagship 8 GHz BW / 67 GHz Freq",
    highlightsZh: [
      "行业最高 8 GHz 实时分析带宽，前沿 6G / 宽带雷达 / 卫星通信首选",
      "标配 16 GB GPU 硬件加速 + i9 128GB 顶级运算核心，EVM 极速测量",
      "标配低相噪 (EPB)、预选器旁路 (MPB)、底噪扩展 (NF2) 与 11 GHz 宽中频输出"
    ],
    highlightsEn: [
      "Industry-leading 8 GHz analysis bandwidth for 6G, wideband radar & satellite",
      "Standard 16 GB GPU acceleration + i9 128GB RAM for ultra-fast EVM analysis",
      "Standard EPB low phase noise, MPB, NF2, and 11 GHz Wide IF output"
    ]
  },
  {
    id: "N9042B",
    name: "N9042B UXA Signal Analyzer",
    chineseName: "N9042B UXA 旗舰信号分析仪",
    category: "analyzer",
    categoryNameZh: "信号与频谱分析仪",
    categoryNameEn: "Signal & Spectrum Analyzer",
    maxFreqGHz: 110.0,
    freqRangeText: "2 Hz - 50 GHz (配 V3050A 扩至 110 GHz)",
    maxBwMHz: 4000,
    bwText: "4 GHz 分析带宽",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "vsa", "radar", "phase_noise", "mmwave"],
    badgeZh: "4 GHz 分析带宽 / 110 GHz 毫米波",
    badgeEn: "4 GHz BW / 110 GHz mmWave",
    highlightsZh: [
      "高达 4 GHz 解调分析带宽，无杂散动态范围 (SFDR) 业内顶级",
      "支持直连 V3050A 频段扩展器无缝覆盖至 110 GHz 毫米波与太赫兹",
      "深度整合 89600 VSA、5G NR、Wi-Fi 7 (320MHz) 及脉冲雷达分析"
    ],
    highlightsEn: [
      "Up to 4 GHz analysis bandwidth with industry-leading SFDR dynamic range",
      "Seamless mmWave extension to 110 GHz via V3050A frequency extender",
      "Fully integrated 89600 VSA, 5G NR, Wi-Fi 7 (320MHz), and radar pulse analysis"
    ]
  },
  {
    id: "SA6210A",
    name: "SA6210A XA5 Signal Analyzer",
    chineseName: "SA6210A XA5 双通道信号分析仪",
    category: "analyzer",
    categoryNameZh: "信号与频谱分析仪",
    categoryNameEn: "Signal & Spectrum Analyzer",
    maxFreqGHz: 32.0,
    freqRangeText: "2 Hz - 32 GHz",
    maxBwMHz: 2000,
    bwText: "最高 2 GHz 带宽 (每通道)",
    channels: 2,
    channelsText: "1 或 2 独立双通道 (相位相干)",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "vsa", "radar", "phase_noise", "mimo"],
    badgeZh: "原生独立双通道 / 2 GHz 带宽",
    badgeEn: "Native Dual-Channel / 2 GHz BW",
    highlightsZh: [
      "同机内置 2 路完全独立且相位相干的 32 GHz 分析通道，2x2 MIMO 理想平台",
      "每通道具备高达 2 GHz 实时分析带宽，标配低相噪与噪声底扩展",
      "支持双通道跨载波 ccEVM 测量与硬件加速"
    ],
    highlightsEn: [
      "Native dual-channel phase-coherent 32 GHz analysis, ideal for 2x2 MIMO",
      "Up to 2 GHz analysis bandwidth per channel with standard low phase noise & NF2",
      "Supports dual-channel cross-carrier ccEVM and hardware-accelerated processing"
    ]
  },
  {
    id: "N9032B",
    name: "N9032B PXA Signal Analyzer",
    chineseName: "N9032B PXA 高性能信号分析仪",
    category: "analyzer",
    categoryNameZh: "信号与频谱分析仪",
    categoryNameEn: "Signal & Spectrum Analyzer",
    maxFreqGHz: 55.0,
    freqRangeText: "2 Hz - 55 GHz",
    maxBwMHz: 2000,
    bwText: "最高 2 GHz 分析带宽 / 实时 RTSA",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "vsa", "radar", "phase_noise", "mmwave"],
    badgeZh: "2 GHz 带宽 / 实时 RTSA 捕获",
    badgeEn: "2 GHz BW / Real-time RTSA",
    highlightsZh: [
      "紧凑 4U 高度实现 2 Hz 至 55 GHz 高频测量，兼备超宽带与极致动态范围",
      "支持最高 2 GHz 分析带宽与高达 510 MHz 实时无缝捕获 (RTSA)",
      "标配低相位噪声与微波预选器旁路，适合高端雷达、卫星与 5G 验证"
    ],
    highlightsEn: [
      "Compact 4U form factor covering 2 Hz to 55 GHz with superior dynamic range",
      "Up to 2 GHz analysis bandwidth and up to 510 MHz Real-Time Spectrum Analysis",
      "Standard low phase noise and MPB, perfect for radar, satellite, and 5G R&D"
    ]
  },
  {
    id: "N9040B",
    name: "N9040B UXA Signal Analyzer",
    chineseName: "N9040B UXA 旗舰信号分析仪",
    category: "analyzer",
    categoryNameZh: "信号与频谱分析仪",
    categoryNameEn: "Signal & Spectrum Analyzer",
    maxFreqGHz: 50.0,
    freqRangeText: "10 Hz - 50 GHz",
    maxBwMHz: 1000,
    bwText: "最高 1 GHz 带宽 / 14.1\" 大屏",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "vsa", "radar", "phase_noise", "mmwave"],
    badgeZh: "极佳纯度 / 14.1\" 触摸大屏",
    badgeEn: "Purest Signal / 14.1\" Touch Display",
    highlightsZh: [
      "拥有 X-Series 中最顶级的相位噪声与极低失真性能",
      "最高支持 1 GHz 分析带宽与 510 MHz RTSA",
      "配备 14.1 英寸高分辨率多点触控电容屏，操作视野极度舒适"
    ],
    highlightsEn: [
      "Purest phase noise and lowest distortion performance in X-Series family",
      "Up to 1 GHz analysis bandwidth and 510 MHz Real-Time Spectrum Analysis",
      "Stunning 14.1-inch high-resolution capacitive multi-touch display"
    ]
  },
  {
    id: "N9030B",
    name: "N9030B PXA Signal Analyzer",
    chineseName: "N9030B PXA 经典高性能信号分析仪",
    category: "analyzer",
    categoryNameZh: "信号与频谱分析仪",
    categoryNameEn: "Signal & Spectrum Analyzer",
    maxFreqGHz: 50.0,
    freqRangeText: "10 Hz - 50 GHz",
    maxBwMHz: 510,
    bwText: "最高 510 MHz 带宽 / 实时 RTSA",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "vsa", "radar", "phase_noise", "mmwave"],
    badgeZh: "高性能基准 / 510 MHz 带宽",
    badgeEn: "Performance Benchmark / 510 MHz BW",
    highlightsZh: [
      "航空航天、国防军工及前沿无线研究的行业性能基准",
      "最高 510 MHz 分析带宽与实时信号分析 RTSA",
      "全系列测量应用软件支持，出色的 DANL 噪声底表现"
    ],
    highlightsEn: [
      "Industry benchmark for aerospace, defense, and high-performance wireless",
      "Up to 510 MHz analysis bandwidth and real-time spectrum analysis (RTSA)",
      "Comprehensive X-Series application suite with exceptional DANL noise floor"
    ]
  },
  {
    id: "N9021B",
    name: "N9021B MXA Signal Analyzer",
    chineseName: "N9021B MXA 宽带无线信号分析仪",
    category: "analyzer",
    categoryNameZh: "信号与频谱分析仪",
    categoryNameEn: "Signal & Spectrum Analyzer",
    maxFreqGHz: 50.0,
    freqRangeText: "10 Hz - 50 GHz",
    maxBwMHz: 510,
    bwText: "最高 510 MHz 分析带宽",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "vsa", "phase_noise", "mmwave"],
    badgeZh: "5G & Wi-Fi 7 产线与研发主力",
    badgeEn: "5G & Wi-Fi 7 Mainstay",
    highlightsZh: [
      "专为宽带无线设计优化，最高支持 510 MHz 分析带宽",
      "Wi-Fi 7 (320 MHz) 与 5G NR 宽带载波聚合绝佳性价比机型",
      "支持 89600 VSA 快速解调与多制式一键测量"
    ],
    highlightsEn: [
      "Optimized for broadband wireless with up to 510 MHz analysis bandwidth",
      "Cost-effective solution for Wi-Fi 7 (320 MHz) and 5G NR carrier aggregation",
      "Supports 89600 VSA fast demodulation and comprehensive one-button apps"
    ]
  },
  {
    id: "N9020B",
    name: "N9020B MXA Signal Analyzer",
    chineseName: "N9020B MXA 中阶通用信号分析仪",
    category: "analyzer",
    categoryNameZh: "信号与频谱分析仪",
    categoryNameEn: "Signal & Spectrum Analyzer",
    maxFreqGHz: 50.0,
    freqRangeText: "10 Hz - 50 GHz",
    maxBwMHz: 160,
    bwText: "最高 160 MHz 分析带宽",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["5g", "vsa", "phase_noise", "mmwave"],
    badgeZh: "无线研发通用中阶主力",
    badgeEn: "Mid-Range Wireless Workhorse",
    highlightsZh: [
      "无线通信研发与高端生产测试的主力仪表",
      "频率覆盖至 50 GHz，最高支持 160 MHz 分析带宽",
      "兼顾卓越测试速度与高性价比"
    ],
    highlightsEn: [
      "Primary workhorse for wireless device development and high-volume test",
      "Frequency coverage up to 50 GHz with up to 160 MHz analysis bandwidth",
      "Balanced combination of measurement speed and test economics"
    ]
  },
  {
    id: "N9010B",
    name: "N9010B EXA Signal Analyzer",
    chineseName: "N9010B EXA 经济型信号分析仪",
    category: "analyzer",
    categoryNameZh: "信号与频谱分析仪",
    categoryNameEn: "Signal & Spectrum Analyzer",
    maxFreqGHz: 44.0,
    freqRangeText: "10 Hz - 44 GHz",
    maxBwMHz: 40,
    bwText: "最高 40 MHz 分析带宽",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["5g", "vsa", "phase_noise"],
    badgeZh: "高性价比通用分析仪",
    badgeEn: "Cost-Effective Analyzer",
    highlightsZh: [
      "高性价比制造与研发基准，频率最高覆盖 44 GHz",
      "标配 10 MHz、选配 25 MHz / 40 MHz 分析带宽",
      "支持 5G NR、相位噪声及 89600 VSA 软件"
    ],
    highlightsEn: [
      "Most cost-effective solution for manufacturing & general RF testing up to 44 GHz",
      "Standard 10 MHz, optional 25 MHz or 40 MHz analysis bandwidth",
      "Supports 5G NR, phase noise, and 89600 VSA software"
    ]
  },
  {
    id: "N991xD_5xD",
    name: "FieldFox D-Series Combination Analyzers (N9916/17/18/50/51/52/53D)",
    chineseName: "FieldFox D 系列手持式微波综合分析仪 (CAT+VNA+SA)",
    category: "analyzer",
    categoryNameZh: "手持式综合/频谱分析仪",
    categoryNameEn: "Handheld Combination Analyzer",
    maxFreqGHz: 54.0,
    freqRangeText: "9 kHz - 54 GHz (配 VDI 扩频至 90 GHz)",
    maxBwMHz: 120,
    bwText: "10 MHz 标配 / 可扩至 40 / 120 MHz 实时带宽",
    channels: 1,
    channelsText: "2 端口 VNA/CAT + 频谱分析一体机",
    formFactor: "handheld",
    tags: ["5g", "vsa", "radar", "mmwave", "analog_mod"],
    badgeZh: "手持三合一 (CAT+VNA+SA) / 54 GHz",
    badgeEn: "Handheld 3-in-1 (CAT+VNA+SA) / 54 GHz",
    highlightsZh: [
      "集电缆天线分析 (CAT)、全双端口 VNA 与 120 MHz 实时频谱仪于一身的军工级手持机",
      "覆盖 14/18/26.5/32/44/50/54 GHz 七款主机，支持 VDI 毫米波扩频至 90 GHz",
      "新增双 SFP+ 10GbE 高速 I/Q 流接口，全面支持 5G NR FR2 OTA、干扰测向与噪声系数"
    ],
    highlightsEn: [
      "All-in-one rugged handheld combining CAT, Full 2-Port VNA, and 120 MHz RTSA",
      "7 models from 14 to 54 GHz, extensible to 90 GHz via VDI PSAX mmWave extenders",
      "Dual SFP+ 10GbE IQ streaming, 5G NR FR2 OTA, TDOA/AoA DF, and Noise Figure"
    ]
  },
  {
    id: "N993xD_6xD",
    name: "FieldFox D-Series Signal Analyzers (N9936/37/38/60/61/62/63D)",
    chineseName: "FieldFox D 系列手持式微波信号分析仪 (SA/RTSA)",
    category: "analyzer",
    categoryNameZh: "手持式信号与频谱分析仪",
    categoryNameEn: "Handheld Signal Analyzer",
    maxFreqGHz: 54.0,
    freqRangeText: "9 kHz - 54 GHz (配 VDI 扩频至 90 GHz)",
    maxBwMHz: 120,
    bwText: "10 MHz 标配 / 可扩至 40 / 120 MHz 实时带宽",
    channels: 1,
    channelsText: "1 通道 (可选全频段跟踪源 Opt 220)",
    formFactor: "handheld",
    tags: ["5g", "vsa", "radar", "mmwave", "analog_mod"],
    badgeZh: "手持 54 GHz 频谱 / 120 MHz 实时带宽",
    badgeEn: "Handheld 54 GHz SA / 120 MHz RTSA",
    highlightsZh: [
      "专为外场 5G/雷达/卫星监测打造的 D 系列手持信号分析仪，覆盖 14 至 54 GHz",
      "支持 120 MHz 实时频谱 (RTSA)、双 SFP+ 10GbE I/Q 流、5G NR OTA 与 EMI/EMF 测量",
      "可选配全频段跟踪源 (Opt 220)、TDOA/AoA 测向及 VDI 90 GHz 毫米波扩频模块"
    ],
    highlightsEn: [
      "Purpose-built rugged handheld signal analyzer covering 14 to 54 GHz (useable to 5 kHz)",
      "Up to 120 MHz RTSA, dual SFP+ 10GbE IQ streaming, 5G NR OTA, and EMI/EMF",
      "Optional full-band tracking generator (220), TDOA/AoA DF, and 90 GHz VDI extenders"
    ]
  },

  // ==========================================
  // 2. SIGNAL GENERATORS (9 models: Vector & Analog)
  // ==========================================
  {
    id: "M9484C",
    name: "M9484C VXG Vector Signal Generator",
    chineseName: "M9484C VXG 旗舰多通道矢量信号发生器",
    category: "generator",
    categoryNameZh: "信号发生器 (矢量/模拟)",
    categoryNameEn: "Signal Generator (Vector/Analog)",
    maxFreqGHz: 54.0,
    freqRangeText: "9 kHz - 54 GHz (V3080A 扩至 110 GHz)",
    maxBwMHz: 2500,
    bwText: "高达 2.5 GHz 调制带宽 (每通道)",
    channels: 4,
    channelsText: "1, 2 或 4 独立矢量通道",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "radar", "phase_noise", "mmwave", "mimo", "pulse_gen", "analog_mod"],
    badgeZh: "4 通道矢量 / 2.5 GHz 带宽 / 54 GHz",
    badgeEn: "4-Ch Vector / 2.5 GHz BW / 54 GHz",
    highlightsZh: [
      "旗舰单机支持多达 4 路完全独立的 54 GHz 矢量通道，相干 MIMO 终极解决方案",
      "每通道提供行业标杆 2.5 GHz 超大调制带宽与低至 -147 dBc/Hz 纯净相位噪声",
      "支持 5G NR FR1/FR2、Wi-Fi 7 (320MHz)、雷达复杂脉冲串与外扩至 110 GHz"
    ],
    highlightsEn: [
      "Flagship instrument supporting up to 4 independent 54 GHz vector channels",
      "Industry-leading 2.5 GHz modulation bandwidth per channel & ultra-pure phase noise",
      "Supports 5G NR, Wi-Fi 7 (320MHz), radar threat simulation, and extension to 110 GHz"
    ]
  },
  {
    id: "AP5042A",
    name: "AP5042A G3 Vector Signal Generator",
    chineseName: "AP5042A G3 多通道紧凑矢量信号发生器",
    category: "generator",
    categoryNameZh: "信号发生器 (矢量/模拟)",
    categoryNameEn: "Signal Generator (Vector/Analog)",
    maxFreqGHz: 40.0,
    freqRangeText: "100 kHz - 40 GHz",
    maxBwMHz: 2000,
    bwText: "2 GHz 调制带宽 (每通道)",
    channels: 4,
    channelsText: "1, 2 或 4 独立通道",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "radar", "phase_noise", "mimo", "pulse_gen", "analog_mod"],
    badgeZh: "4 通道紧凑矢量 / 2 GHz 带宽",
    badgeEn: "4-Ch Compact Vector / 2 GHz BW",
    highlightsZh: [
      "紧凑模块化架构内集成多达 4 个独立的 40 GHz 矢量信号发生通道",
      "每通道提供高达 2 GHz RF 调制带宽与 1024 MSa 波形存储深度",
      "多通道通道间时延与相位精准对齐，5G/MIMO 多天线阵列测试利器"
    ],
    highlightsEn: [
      "Up to 4 independent 40 GHz vector channels in a compact modular chassis",
      "Up to 2 GHz RF modulation bandwidth per channel with 1024 MSa ARB memory",
      "Precise inter-channel skew and phase alignment for multi-antenna MIMO testing"
    ]
  },
  {
    id: "AP5041A",
    name: "AP5041A Vector Signal Generator",
    chineseName: "AP5041A 紧凑矢量信号发生器",
    category: "generator",
    categoryNameZh: "信号发生器 (矢量/模拟)",
    categoryNameEn: "Signal Generator (Vector/Analog)",
    maxFreqGHz: 40.0,
    freqRangeText: "100 kHz - 40 GHz",
    maxBwMHz: 2000,
    bwText: "2 GHz 调制带宽",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "radar", "phase_noise", "pulse_gen", "analog_mod"],
    badgeZh: "单通道 40 GHz / 2 GHz 调制带宽",
    badgeEn: "1-Ch 40 GHz / 2 GHz Modulation BW",
    highlightsZh: [
      "高性价比单通道 40 GHz 微波矢量信号发生器，最高 2 GHz 调制带宽",
      "内置实时信号减损仿真（相噪注入、多音生成、AWGN 噪声叠加）",
      "紧凑尺寸与高可靠性，适合自动化测试产线与台式研发"
    ],
    highlightsEn: [
      "Cost-effective single-channel 40 GHz vector source with up to 2 GHz BW",
      "Real-time real-world impairments (phase noise injection, multitone, AWGN)",
      "Compact footprint and high reliability for both ATE systems and benchtop R&D"
    ]
  },
  {
    id: "N5186A",
    name: "N5186A MXG Vector Signal Generator",
    chineseName: "N5186A MXG 新一代多通道矢量信号发生器",
    category: "generator",
    categoryNameZh: "信号发生器 (矢量/模拟)",
    categoryNameEn: "Signal Generator (Vector/Analog)",
    maxFreqGHz: 8.5,
    freqRangeText: "9 kHz - 8.5 GHz",
    maxBwMHz: 960,
    bwText: "最高 960 MHz 调制带宽 (每通道)",
    channels: 4,
    channelsText: "1, 2 或 4 独立通道 (紧凑 2U)",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "phase_noise", "mimo", "pulse_gen", "analog_mod"],
    badgeZh: "2U 四通道矢量 / 960 MHz 带宽",
    badgeEn: "2U 4-Ch Vector / 960 MHz BW",
    highlightsZh: [
      "在业界首创的 2U 紧凑机箱内集成多达 4 路独立的 8.5 GHz 矢量源",
      "每通道提供高达 960 MHz 调制带宽，完美覆盖 Wi-Fi 7 (320MHz) 与 5G NR FR1",
      "业内领先的超低相位噪声与出厂内置反射计高精度电平校准"
    ],
    highlightsEn: [
      "Industry-first 2U chassis integrating up to 4 independent 8.5 GHz vector channels",
      "Up to 960 MHz modulation bandwidth per channel for Wi-Fi 7 & 5G NR FR1",
      "World-class low phase noise with built-in reflectometer for precise power leveling"
    ]
  },
  {
    id: "N5182B",
    name: "N5182B MXG Vector Signal Generator",
    chineseName: "N5182B MXG 经典矢量信号发生器",
    category: "generator",
    categoryNameZh: "信号发生器 (矢量/模拟)",
    categoryNameEn: "Signal Generator (Vector/Analog)",
    maxFreqGHz: 6.0,
    freqRangeText: "9 kHz - 6 GHz",
    maxBwMHz: 160,
    bwText: "最高 160 MHz 调制带宽",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "phase_noise", "pulse_gen", "analog_mod"],
    badgeZh: "经典产线/研发通用矢量源",
    badgeEn: "Classic General Vector Source",
    highlightsZh: [
      "全球广泛部署的经典金牌射频矢量信号发生器",
      "频率覆盖 9 kHz 至 6 GHz，最高 160 MHz 调制带宽",
      "拥有极高的可靠性、微秒级快切与出色的相位噪声表现"
    ],
    highlightsEn: [
      "Globally acclaimed standard vector signal generator for RF communication",
      "Frequency from 9 kHz up to 6 GHz with up to 160 MHz modulation bandwidth",
      "Exceptional uptime, sub-millisecond fast switching, and low phase noise"
    ]
  },
  {
    id: "AP5022A",
    name: "AP5022A G3 Analog Signal Generator",
    chineseName: "AP5022A G3 多通道模拟信号发生器",
    category: "generator",
    categoryNameZh: "信号发生器 (矢量/模拟)",
    categoryNameEn: "Signal Generator (Vector/Analog)",
    maxFreqGHz: 54.0,
    freqRangeText: "9 kHz - 54 GHz",
    maxBwMHz: 0,
    bwText: "CW 连续波 / 模拟调制",
    channels: 4,
    channelsText: "1, 2 或 4 独立通道",
    formFactor: "benchtop",
    tags: ["phase_noise", "mmwave", "mimo", "pulse_gen", "analog_mod"],
    badgeZh: "4 通道模拟源 / 54 GHz 毫米波",
    badgeEn: "4-Ch Analog / 54 GHz mmWave",
    highlightsZh: [
      "多达 4 路独立的 54 GHz 连续波/模拟调制信号发生通道",
      "极佳的近端与远端相位噪声，通道间支持紧密锁相与精密相位调节",
      "内置机械步进衰减器、脉冲调制与高输出功率选件"
    ],
    highlightsEn: [
      "Up to 4 independent 54 GHz CW / analog modulation signal channels",
      "Outstanding close-in phase noise with precise inter-channel phase synchronization",
      "Mechanical step attenuators, pulse modulation, and high output power options"
    ]
  },
  {
    id: "AP5021A",
    name: "AP5021A G3 Analog Signal Generator",
    chineseName: "AP5021A G3 紧凑模拟信号发生器",
    category: "generator",
    categoryNameZh: "信号发生器 (矢量/模拟)",
    categoryNameEn: "Signal Generator (Vector/Analog)",
    maxFreqGHz: 54.0,
    freqRangeText: "9 kHz - 54 GHz",
    maxBwMHz: 0,
    bwText: "CW 连续波 / 模拟调制",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["phase_noise", "mmwave", "pulse_gen", "analog_mod"],
    badgeZh: "紧凑单通道 54 GHz 模拟源",
    badgeEn: "Compact 1-Ch 54 GHz Analog",
    highlightsZh: [
      "紧凑高集成度 9 kHz 至 54 GHz 连续波微波模拟信号发生器",
      "极致频率纯度与稳定性，具备极窄脉冲调制与 AM/FM/PM 功能",
      "适合本振 LO 替代、微波元器件测试及雷达接收机灵敏度校准"
    ],
    highlightsEn: [
      "Compact high-density 9 kHz to 54 GHz CW microwave analog signal source",
      "Superior frequency purity and stability with narrow pulse and AM/FM/PM",
      "Ideal for LO substitution, microwave component test, and radar receiver check"
    ]
  },
  {
    id: "N5183B",
    name: "N5183B MXG Microwave Analog Signal Generator",
    chineseName: "N5183B MXG 微波模拟信号发生器",
    category: "generator",
    categoryNameZh: "信号发生器 (矢量/模拟)",
    categoryNameEn: "Signal Generator (Vector/Analog)",
    maxFreqGHz: 40.0,
    freqRangeText: "9 kHz - 40 GHz (VDI 扩至 1.1 THz)",
    maxBwMHz: 0,
    bwText: "CW 连续波 / 模拟调制",
    channels: 1,
    channelsText: "1 通道",
    formFactor: "benchtop",
    tags: ["phase_noise", "radar", "mmwave", "pulse_gen", "analog_mod"],
    badgeZh: "超高功率 / 40 GHz / 1.1 THz 扩展",
    badgeEn: "High Power / 40 GHz / 1.1 THz Ext",
    highlightsZh: [
      "专为微波与毫米波设计，频率覆盖至 40 GHz，可由 VDI 模块扩展至 1.1 THz",
      "提供极高输出功率与 UNY 超低相位噪声，克服测试夹具严重衰减",
      "微秒级快速频率切换，支持窄脉冲调制与复杂脉冲串生成"
    ],
    highlightsEn: [
      "High-power microwave source up to 40 GHz, expandable to 1.1 THz with VDI",
      "High output power and UNY ultra-low phase noise to overcome cable losses",
      "Fast frequency switching with narrow pulse modulation and pulse train generation"
    ]
  },
  {
    id: "SG6311A",
    name: "SG6311A PSG XG7-Class Analog Signal Generator",
    chineseName: "SG6311A PSG XG7 计量级双通道模拟信号发生器",
    category: "generator",
    categoryNameZh: "信号发生器 (矢量/模拟)",
    categoryNameEn: "Signal Generator (Vector/Analog)",
    maxFreqGHz: 20.0,
    freqRangeText: "9 kHz - 20 GHz",
    maxBwMHz: 0,
    bwText: "CW 连续波 / 模拟调制",
    channels: 2,
    channelsText: "1 或 2 独立通道 (紧凑 2U)",
    formFactor: "benchtop",
    tags: ["phase_noise", "radar", "mimo", "pulse_gen", "analog_mod"],
    badgeZh: "计量级极致纯净 / 2U 双通道 20 GHz",
    badgeEn: "Metrology Purity / 2U 2-Ch 20 GHz",
    highlightsZh: [
      "计量级信号纯度与超低噪声，2U 机箱内提供双通道 20 GHz 模拟输出",
      "支持 EP6 旗舰级超低相位噪声与 2.4 GHz 超高频低相噪参考锁相输入",
      "配备高输出功率 (1EB)、扫描调制 (1SM) 及 PathWave 自动去嵌校准"
    ],
    highlightsEn: [
      "Metrology-grade signal purity and ultra-low noise with 2 channels in 2U",
      "EP6 ultra-low phase noise option and 2.4 GHz reference input for extreme stability",
      "High output power (1EB), scan modulation (1SM), and PathWave de-embedding"
    ]
  },

  // ==========================================
  // 3. TRANSCEIVERS & WIRELESS TEST SETS (3 models)
  // ==========================================
  {
    id: "M9415B",
    name: "M9415B VXT PXIe Vector Transceiver",
    chineseName: "M9415B VXT PXIe 矢量收发信机 (20 GHz)",
    category: "transceiver",
    categoryNameZh: "收发信机与无线测试套件",
    categoryNameEn: "Transceiver & Wireless Test Set",
    maxFreqGHz: 20.0,
    freqRangeText: "380 MHz - 20 GHz",
    maxBwMHz: 1200,
    bwText: "1.2 GHz 调制与分析带宽",
    channels: 1,
    channelsText: "1 通道 (一体化内置 VSG + VSA)",
    formFactor: "modular_pxie",
    tags: ["5g", "wifi7", "vsa", "pulse_gen"],
    badgeZh: "3插槽 PXIe / 20 GHz / 1.2 GHz 带宽",
    badgeEn: "3-Slot PXIe / 20 GHz / 1.2 GHz BW",
    highlightsZh: [
      "单台 3 插槽 PXIe 模块内集成高性能 20 GHz 矢量信号发生器与分析仪",
      "提供高达 1.2 GHz 瞬时调制与分析带宽，全面满足 Wi-Fi 7 (320M) 与 5G 测试",
      "内置模拟基带 I/Q (BBIQ) 接口，极大地压缩产线测试占地与吞吐节拍"
    ],
    highlightsEn: [
      "Integrated 20 GHz vector generator and analyzer in a 3-slot PXIe module",
      "Up to 1.2 GHz instantaneous bandwidth for Wi-Fi 7 (320M) and 5G NR test",
      "Built-in analog I/Q interfaces, minimizing test footprint and maximizing throughput"
    ]
  },
  {
    id: "M9415A",
    name: "M9415A VXT PXIe Vector Transceiver",
    chineseName: "M9415A VXT PXIe 矢量收发信机 (12 GHz)",
    category: "transceiver",
    categoryNameZh: "收发信机与无线测试套件",
    categoryNameEn: "Transceiver & Wireless Test Set",
    maxFreqGHz: 12.0,
    freqRangeText: "380 MHz - 12 GHz",
    maxBwMHz: 1200,
    bwText: "1.2 GHz 调制与分析带宽",
    channels: 1,
    channelsText: "1 通道 (一体化内置 VSG + VSA)",
    formFactor: "modular_pxie",
    tags: ["5g", "wifi7", "vsa", "pulse_gen"],
    badgeZh: "3插槽 PXIe / 12 GHz / 1.2 GHz 带宽",
    badgeEn: "3-Slot PXIe / 12 GHz / 1.2 GHz BW",
    highlightsZh: [
      "3 插槽 PXIe 架构集成 12 GHz 矢量发生与分析能力，超宽带无线生产首选",
      "高达 1.2 GHz 实时带宽，Wi-Fi 7 / Wi-Fi 6E / 5G NR 产线极速测试",
      "紧凑模块化与高速背板触发，适合高密度多端口自动化 ATE 机柜"
    ],
    highlightsEn: [
      "Compact 3-slot PXIe transceiver up to 12 GHz with 1.2 GHz bandwidth",
      "High-speed throughput for Wi-Fi 7, Wi-Fi 6E, and 5G production testing",
      "PXIe backplane trigger and modular density for high-volume automated test"
    ]
  },
  {
    id: "E6680E",
    name: "E6680E Wireless Test Set",
    chineseName: "E6680E 无线综合测试仪",
    category: "transceiver",
    categoryNameZh: "收发信机与无线测试套件",
    categoryNameEn: "Transceiver & Wireless Test Set",
    maxFreqGHz: 7.3,
    freqRangeText: "380 MHz - 7.3 GHz",
    maxBwMHz: 800,
    bwText: "最高 800 MHz 分析带宽",
    channels: 4,
    channelsText: "多达 4 独立收发端口",
    formFactor: "benchtop",
    tags: ["5g", "wifi7", "vsa", "mimo"],
    badgeZh: "极速无线产线测试 / 800 MHz 带宽",
    badgeEn: "High-Speed Wireless Test / 800 MHz BW",
    highlightsZh: [
      "专为大规模制造产线打造的高吞吐无线测试平台，频率覆盖至 7.3 GHz",
      "高达 800 MHz 带宽，原生支持 Wi-Fi 7 (320 MHz) 与 5G NR 全制式并行测试",
      "支持灵活配置 1 至 4 个独立收发通道，海量多工位并发测试"
    ],
    highlightsEn: [
      "High-throughput manufacturing test set for extreme-scale device production",
      "Up to 800 MHz bandwidth with native Wi-Fi 7 (320 MHz) & 5G NR parallel test",
      "Scalable from 1 to 4 independent transceiver ports for multi-DUT testing"
    ]
  },

  // ==========================================
  // 4. TEST & MEASUREMENT SOFTWARE (1 suite)
  // ==========================================
  {
    id: "89600_VSA",
    name: "PathWave Vector Signal Analysis (89600 VSA) Software",
    chineseName: "PathWave 89600 VSA 矢量信号分析软件与订阅套装",
    category: "software",
    categoryNameZh: "测试分析软件与订阅套装",
    categoryNameEn: "Test & Measurement Software Suite",
    maxFreqGHz: 110.0,
    freqRangeText: "无上限 (Advanced) / 55 GHz (Standard) / 8 GHz (Essentials)",
    maxBwMHz: 8000,
    bwText: "无上限 (Advanced) / 2.16 GHz (Standard) / 160 MHz (Essentials)",
    channels: 64,
    channelsText: "最高 64 通道相干 / 512 并发实例",
    formFactor: "software",
    tags: ["5g", "wifi7", "vsa", "radar", "mmwave", "mimo", "analog_mod"],
    badgeZh: "75+ 制式解调 / 订阅套装最高省 30%",
    badgeEn: "75+ Demod Standards / Promo Save up to 30%",
    highlightsZh: [
      "全新分级核心授权 (89601201C/202C/203C)，无缝连接 45+ 种 Keysight 硬件平台与 ADS/SystemVue",
      "全面覆盖 6G (6GR)、5G NR/5G-Adv、Wi-Fi 7 (320MHz)、脉冲/FMCW 雷达、DVB-S2X 与 ccEVM",
      "内置 2027 订阅套装促销 (89601C–89604C / 89601BAXC)，Pick-2/3/5 立省 20% / 25% / 30%"
    ],
    highlightsEn: [
      "New tiered core (89601201C/202C/203C) connecting 45+ Keysight hardware platforms & ADS/SystemVue",
      "Demodulates 6G (6GR), 5G NR/5G-Adv, Wi-Fi 7 (320MHz), Pulse/FMCW Radar, DVB-S2X & ccEVM",
      "Includes Subscription Bundles Promotion (89601C–89604C / 89601BAXC) saving up to 30%"
    ]
  }
];
