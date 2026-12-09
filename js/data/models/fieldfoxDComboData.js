// Keysight FieldFox D-Series RF & Microwave Combination Analyzers (N9916D/17D/18D/50D/51D/52D/53D)
// Reference: Keysight Configuration Guide 3125-1447.EN (April 2026)

export const N991xD_5xD_DATA = {
  id: "N991xD_5xD",
  name: "FieldFox D-Series Combination Analyzers (N9916/17/18/50/51/52/53D)",
  subtitle: "14 / 18 / 26.5 / 32 / 44 / 50 / 54 GHz Handheld CAT + VNA + Signal Analyzer (up to 120 MHz BW)",
  family: "FieldFox D-Series Handheld Analyzers",
  docNumber: "3125-1447.EN",
  description: "全新一代 Keysight FieldFox D 系列手持式射频/微波综合分析仪（N9916D–N9953D），集成电缆天线分析仪 (CAT)、全双端口矢量网络分析仪 (VNA) 与高达 120 MHz 分析带宽的频谱/实时频谱分析仪 (SA/RTSA)。标配双 SFP+ 10GbE 光口、USB 3.0/DP 输出、独立 Trig In / Ref Out / Trig Out 接口，支持外接毫米波扩频模块至 90 GHz。",
  baseSpecs: {
    display: "Ruggedized High-Brightness Outdoor-Viewable Multi-Touch Display",
    processor: "Next-Gen D-Series High-Speed Processing Engine with Dual SFP+ (10 GbE)",
    storage: "Internal High-Speed Storage + USB 3.0 / DP Out & MicroSD",
    os: "FieldFox Embedded Real-Time Instrument OS (MIL-PRF-28800F Class 2 Rugged)",
    standardBandwidth: "10 MHz Standard SA Analysis Bandwidth (Upgradeable to 40 MHz / 120 MHz)",
    standardApps: "Cable and Antenna Analyzer (CAT) Base Model + Included AC/DC Adapter, Battery & Soft Carrying Case"
  },
  steps: [
    {
      id: "step1",
      stepNumber: 1,
      title: "选择综合分析仪机型与频率范围 (Select Combo Analyzer Model - Required)",
      englishTitle: "Select Combination Analyzer Model & Frequency Range",
      subtitle: "必选项：根据所需最高频率范围（14 至 54 GHz）选择对应的 FieldFox D 系列综合分析仪主机型号（标配 CAT 电缆天线分析仪）",
      englishSubtitle: "Required. Select the FieldFox D-Series Combination Analyzer model (N9916D–N9953D) for your desired frequency range.",
      type: "single",
      options: [
        {
          id: "N991xD_5xD-N9916D",
          code: "N9916D",
          name: "N9916D — 14 GHz 手持式微波综合分析仪 (Type-N 接口)",
          englishName: "N9916D 14 GHz FieldFox Microwave Combination Analyzer",
          category: "Frequency",
          priceEstimate: "$24,500",
          freqMaxGHz: 14.0,
          description: "CAT/VNA 频率范围 30 kHz 至 14 GHz，SA 频谱分析 9 kHz 至 14 GHz，测试端口为 Type-N (f) 接口。",
          englishDescription: "CAT & VNA: 30 kHz to 14 GHz; SA: 9 kHz to 14 GHz. Test port connectors: Type-N (f)."
        },
        {
          id: "N991xD_5xD-N9917D",
          code: "N9917D",
          name: "N9917D — 18 GHz 手持式微波综合分析仪 (Type-N 接口)",
          englishName: "N9917D 18 GHz FieldFox Microwave Combination Analyzer",
          category: "Frequency",
          priceEstimate: "$28,500",
          freqMaxGHz: 18.0,
          description: "CAT/VNA 频率范围 30 kHz 至 18 GHz，SA 频谱分析 9 kHz 至 18 GHz，测试端口为 Type-N (f) 接口。",
          englishDescription: "CAT & VNA: 30 kHz to 18 GHz; SA: 9 kHz to 18 GHz. Test port connectors: Type-N (f)."
        },
        {
          id: "N991xD_5xD-N9918D",
          code: "N9918D",
          name: "N9918D — 26.5 GHz 手持式微波综合分析仪 (3.5 mm 接口)",
          englishName: "N9918D 26.5 GHz FieldFox Microwave Combination Analyzer",
          category: "Frequency",
          priceEstimate: "$34,500",
          freqMaxGHz: 26.5,
          description: "CAT/VNA 频率范围 30 kHz 至 26.5 GHz，SA 频谱分析 9 kHz 至 26.5 GHz，测试端口为 3.5 mm (m) 接口。",
          englishDescription: "CAT & VNA: 30 kHz to 26.5 GHz; SA: 9 kHz to 26.5 GHz. Test port connectors: 3.5 mm (m)."
        },
        {
          id: "N991xD_5xD-N9950D",
          code: "N9950D",
          name: "N9950D — 32 GHz 手持式毫米波综合分析仪 (2.4 mm 接口)",
          englishName: "N9950D 32 GHz FieldFox Microwave Combination Analyzer",
          category: "Frequency",
          priceEstimate: "$42,000",
          freqMaxGHz: 32.0,
          description: "CAT/VNA 频率范围 300 kHz 至 32 GHz，SA 频谱分析 9 kHz 至 32 GHz，测试端口为 2.4 mm (m) 接口；支持 5G FR2 及相控阵天线选件 360。",
          englishDescription: "CAT & VNA: 300 kHz to 32 GHz; SA: 9 kHz to 32 GHz. Test port connectors: 2.4 mm (m). Supports Opt 360."
        },
        {
          id: "N991xD_5xD-N9951D",
          code: "N9951D",
          name: "N9951D — 44 GHz 手持式毫米波综合分析仪 (2.4 mm 接口)",
          englishName: "N9951D 44 GHz FieldFox Microwave Combination Analyzer",
          category: "Frequency",
          priceEstimate: "$49,500",
          freqMaxGHz: 44.0,
          description: "CAT/VNA 频率范围 300 kHz 至 44 GHz，SA 频谱分析 9 kHz 至 44 GHz，测试端口为 2.4 mm (m) 接口；完整覆盖 Ka/Q 波段与 5G FR2。",
          englishDescription: "CAT & VNA: 300 kHz to 44 GHz; SA: 9 kHz to 44 GHz. Test port connectors: 2.4 mm (m)."
        },
        {
          id: "N991xD_5xD-N9952D",
          code: "N9952D",
          name: "N9952D — 50 GHz 手持式毫米波综合分析仪 (2.4 mm 接口)",
          englishName: "N9952D 50 GHz FieldFox Microwave Combination Analyzer",
          category: "Frequency",
          priceEstimate: "$56,500",
          freqMaxGHz: 50.0,
          description: "CAT/VNA 频率范围 300 kHz 至 50 GHz，SA 频谱分析 9 kHz 至 50 GHz，测试端口为 2.4 mm (m) 接口。",
          englishDescription: "CAT & VNA: 300 kHz to 50 GHz; SA: 9 kHz to 50 GHz. Test port connectors: 2.4 mm (m)."
        },
        {
          id: "N991xD_5xD-N9953D",
          code: "N9953D",
          name: "N9953D — 54 GHz 旗舰手持式毫米波综合分析仪 (1.85 mm 接口)",
          englishName: "N9953D 54 GHz FieldFox Microwave Combination Analyzer",
          category: "Frequency",
          priceEstimate: "$62,000",
          freqMaxGHz: 54.0,
          description: "FieldFox D 系列最高频率综合分析仪：CAT/VNA 300 kHz 至 54 GHz，SA 9 kHz 至 54 GHz，测试端口为 1.85 mm (m) 接口。",
          englishDescription: "Flagship 54 GHz Combo Analyzer. CAT & VNA: 300 kHz to 54 GHz; SA: 9 kHz to 54 GHz. 1.85 mm (m) ports."
        }
      ]
    },
    {
      id: "step2",
      stepNumber: 2,
      title: "电缆天线分析 (CAT) 与矢量网络分析 (VNA) 选件",
      englishTitle: "CAT & Vector Network Analysis (VNA) Options",
      subtitle: "基础主机出厂标配电缆天线分析仪 (CAT)，可根据需要添加 VNA 传输/反射、全双端口 S 参数、时域分析与矢量电压表功能",
      englishSubtitle: "Cable & Antenna Analyzer (CAT) is standard. Add VNA T/R, Full 2-Port S-Parameters, Time Domain, TDR, and Vector Voltmeter.",
      type: "multiple",
      options: [
        {
          id: "N991xD_5xD-CAT-STD",
          code: "Base CAT",
          name: "电缆与天线分析仪基础功能 (出厂标配)",
          englishName: "Cable and Antenna Analyzer (Base Model Standard)",
          category: "CAT/VNA",
          priceEstimate: "Standard",
          isStandard: true,
          description: "出厂标配 DTF 故障点定位 (dB/线性/VSWR)、回波损耗与单端口电缆损耗测量，支持 CalReady/OSL/响应校准。",
          englishDescription: "Standard base model CAT: DTF, return loss, 1-port cable loss, CalReady/OSL/response calibration."
        },
        {
          id: "N991xD_5xD-210",
          code: "Option 210",
          name: "VNA 传输/反射 (T/R) 测量功能",
          englishName: "VNA Transmission/Reflection (T/R)",
          category: "CAT/VNA",
          priceEstimate: "+$4,500",
          description: "增加 S11/S21 幅度与相位测量、群时延测量及 CAT 双端口插入损耗测量，同时解锁 Opt 233 频谱仪的扫描跟踪源模式（建议配校准件）。",
          englishDescription: "Adds VNA T/R (S11/S21 magnitude & phase), 2-port insertion loss in CAT, and swept TG mode with Opt 233."
        },
        {
          id: "N991xD_5xD-211",
          code: "Option 211",
          name: "VNA 全双端口 S 参数测量 (Full 2-Port S-Parameters)",
          englishName: "VNA Full 2-Port S-Parameters",
          category: "CAT/VNA",
          priceEstimate: "+$5,800",
          requires: ["N991xD_5xD-210"],
          description: "增加完整四项 S 参数 (S11, S21, S22, S12) 幅度与相位测量以及全双端口误差校准（需先选配 Option 210）。",
          englishDescription: "Full 4 S-parameters (S11, S21, S22, S12) magnitude & phase plus full 2-port calibration. Requires Option 210."
        },
        {
          id: "N991xD_5xD-010",
          code: "Option 010",
          name: "VNA 时域分析 (Time Domain Analysis & Gating)",
          englishName: "VNA Time Domain",
          category: "CAT/VNA",
          priceEstimate: "+$2,800",
          requires: ["N991xD_5xD-210"],
          description: "同时查看时域与频域响应，支持低通/冲击/带通模式与时域选通 (Gating) 去除夹具影响（需 Option 210，建议配 211）。",
          englishDescription: "Simultaneous time & frequency domain view with gating, low-pass, impulse, and band-pass modes. Requires Option 210."
        },
        {
          id: "N991xD_5xD-212",
          code: "Option 212",
          name: "单端口混合模式 S 参数 (1-Port Mixed-Mode S-Parameters)",
          englishName: "1-Port Mixed-Mode S-Parameters",
          category: "CAT/VNA",
          priceEstimate: "+$2,200",
          requires: ["N991xD_5xD-210", "N991xD_5xD-211"],
          description: "支持差分器件与平衡电缆的共模/差模混合模式 S 参数测量（需 Option 210 和 211）。",
          englishDescription: "Mixed-mode S-parameters for balanced/differential devices. Requires Options 210 and 211."
        },
        {
          id: "N991xD_5xD-215",
          code: "Option 215",
          name: "TDR 时域反射电缆测量 (TDR Cable Measurements)",
          englishName: "TDR Cable Measurements",
          category: "CAT/VNA",
          priceEstimate: "+$2,400",
          description: "高分辨率时域反射计 (TDR) 阻抗曲线与电缆故障定位分析，无需额外前置 VNA 选件。",
          englishDescription: "Time-domain reflectometry (TDR) cable impedance and fault analysis."
        },
        {
          id: "N991xD_5xD-308",
          code: "Option 308",
          name: "矢量电压表功能 (Vector Voltmeter - VVM)",
          englishName: "Vector Voltmeter (VVM)",
          category: "CAT/VNA",
          priceEstimate: "+$2,600",
          description: "替代传统 HP 8508A 实现电长度匹配与电缆修剪；搭配 Option 210 和 211 可实现完整双端口传输及 A/B、B/A 比值测量。",
          englishDescription: "1-port cable trimming; add Options 210 & 211 for full 2-port transmission and A/B, B/A VVM measurements."
        }
      ]
    },
    {
      id: "step3",
      stepNumber: 3,
      title: "频谱分析仪基础、分析带宽与前置放大器选件",
      englishTitle: "Spectrum Analyzer Core, Analysis Bandwidth & Preamplifier",
      subtitle: "综合分析仪需选配 Option 233 开启频谱分析仪功能，随后可扩展前置放大器 (235) 与 40 MHz / 120 MHz 宽带分析带宽",
      englishSubtitle: "Add Option 233 to enable Spectrum Analyzer mode, plus Preamplifier (235) and 40/120 MHz analysis bandwidth.",
      type: "multiple",
      options: [
        {
          id: "N991xD_5xD-233",
          code: "Option 233",
          name: "频谱分析仪核心功能 (Spectrum Analyzer)",
          englishName: "Spectrum Analyzer",
          category: "Spectrum Analysis",
          priceEstimate: "+$5,200",
          description: "激活全频段频谱分析仪模式（含信道功率、OBW、ACP、SEM、AM/FM 调谐监听、场强及独立 CW 信号源），是所有频谱/RTSA/OTA 选件的前置基础。",
          englishDescription: "Enables full-band Spectrum Analyzer mode (CP, OBW, ACP, SEM, field strength, CW TG source). Prerequisite for SA options."
        },
        {
          id: "N991xD_5xD-235",
          code: "Option 235",
          name: "全频段内部前置放大器 (Pre-amplifier)",
          englishName: "Pre-amplifier",
          category: "Preamplifier",
          priceEstimate: "+$2,600",
          requires: ["N991xD_5xD-233"],
          description: "显著降低显示平均噪声电平 (DANL)，强烈推荐用于微弱信号监测、噪声系数 (356)、RTSA (350) 与 5G/LTE OTA 路测（需 Option 233）。",
          englishDescription: "Full-band internal preamplifier for improved sensitivity (DANL). Requires Option 233; recommended for 350/356/370/371/378."
        },
        {
          id: "N991xD_5xD-BW10",
          code: "Standard 10 MHz",
          name: "10 MHz 标配分析带宽 (Standard Bandwidth)",
          englishName: "10 MHz Analysis Bandwidth (Standard)",
          category: "Bandwidth",
          priceEstimate: "Standard",
          isStandard: true,
          description: "FieldFox D 系列出厂默认标配 10 MHz 中频分析带宽。",
          englishDescription: "Standard 10 MHz analysis bandwidth included with Spectrum Analyzer mode."
        },
        {
          id: "N991xD_5xD-B04",
          code: "Option B04",
          name: "40 MHz 分析带宽 (Analysis Bandwidth, 40 MHz)",
          englishName: "Analysis Bandwidth, 40 MHz",
          category: "Bandwidth",
          priceEstimate: "+$3,800",
          requires: ["N991xD_5xD-233"],
          description: "将实时频谱、I/Q 分析与 VSA 解调带宽扩展至 40 MHz（需 Option 233，推荐配合 350/351/89601C 使用）。",
          englishDescription: "Upgrades analysis bandwidth to 40 MHz. Requires Option 233; recommend 350, 351, or 89600 VSA."
        },
        {
          id: "N991xD_5xD-B10",
          code: "Option B10",
          name: "120 MHz 旗舰分析带宽 (Analysis Bandwidth, 120 MHz)",
          englishName: "Analysis Bandwidth, 120 MHz",
          category: "Bandwidth",
          priceEstimate: "+$7,900",
          requires: ["N991xD_5xD-233"],
          description: "FieldFox D 系列最高 120 MHz 实时分析与 I/Q 流带宽，支持 100 MHz 5G NR OTA 信号捕获与宽带雷达分析（需 Option 233，5G NR 选件 378 必配）。",
          englishDescription: "Maximum 120 MHz analysis & IQ streaming bandwidth. Requires Option 233; mandatory for 5G NR OTA (Option 378)."
        }
      ]
    },
    {
      id: "step4",
      stepNumber: 4,
      title: "高级频谱分析、RTSA、5G/LTE OTA 与干扰测向选件",
      englishTitle: "Advanced Spectrum, RTSA, 5G/LTE OTA & Direction Finding",
      subtitle: "按需选配实时频谱 (RTSA)、I/Q 流、噪声系数、5G NR/LTE 空口测量、EMI/EMF 以及 TDOA/AoA 干扰测向功能",
      englishSubtitle: "Select RTSA, IQ Analyzer/Streaming, Noise Figure, 5G NR/LTE OTA, EMI/EMF, and TDOA/AoA direction finding.",
      type: "multiple",
      options: [
        {
          id: "N991xD_5xD-350",
          code: "Option 350",
          name: "实时频谱分析仪 (Real-Time Spectrum Analyzer - RTSA)",
          englishName: "Real-Time Spectrum Analyzer (RTSA)",
          category: "Spectrum Analysis",
          priceEstimate: "+$4,800",
          requires: ["N991xD_5xD-233"],
          description: "高达 120 MHz 实时带宽，100% 捕获微秒级瞬态干扰、跳频与雷达脉冲信号（需 Option 233，推荐配 235 与 B10）。",
          englishDescription: "Real-time spectrum analysis with density/spectrogram views to capture elusive intermittent signals. Requires Option 233."
        },
        {
          id: "N991xD_5xD-351",
          code: "Option 351",
          name: "I/Q 矢量信号分析仪 (I/Q Analyzer - IQA)",
          englishName: "I/Q Analyzer (IQA)",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,900",
          requires: ["N991xD_5xD-233"],
          description: "在手持仪表上直接捕获并查看 I/Q 波形、频谱与幅度/相位分布（需 Option 233）。",
          englishDescription: "Captures and analyzes I/Q data directly on FieldFox. Requires Option 233."
        },
        {
          id: "N991xD_5xD-353",
          code: "Option 353",
          name: "高速 I/Q 数据流输出 (IQ Streaming up to 120 MHz)",
          englishName: "IQ Streaming",
          category: "Spectrum Analysis",
          priceEstimate: "+$4,200",
          requires: ["N991xD_5xD-233", "N991xD_5xD-351"],
          description: "利用 D 系列双 SFP+ 10GbE 光口实现高达 120 MHz 带宽的无间断 I/Q 数据流录制与回传（需 Option 233 和 351，配 B10 可达 120 MHz）。",
          englishDescription: "Continuous IQ data streaming up to 120 MHz bandwidth (with B10) over D-Series 10GbE SFP+. Requires Options 233 & 351."
        },
        {
          id: "N991xD_5xD-378",
          code: "Option 378",
          name: "5G NR 空口解调分析 (Over-the-Air 5G NR)",
          englishName: "Over-the-Air (OTA) 5G NR",
          category: "Wireless OTA",
          priceEstimate: "+$6,500",
          requires: ["N991xD_5xD-233", "N991xD_5xD-B10", "N991xD_5xD-307"],
          description: "支持 5G NR FR1 与 FR2 毫米波 SSB 波束扫描、PCI、RSRP/RSRQ/SINR 及 EVM 解调（需 Option 233, B10 和 307，推荐 235）。",
          englishDescription: "5G NR OTA demodulation (PCI, SSB beams, RSRP/RSRQ/SINR). Requires Options 233, B10, and 307; recommend 235."
        },
        {
          id: "N991xD_5xD-370",
          code: "Option 370",
          name: "LTE FDD 空口解调分析 (Over-the-Air LTE FDD)",
          englishName: "Over-the-Air (OTA) LTE FDD",
          category: "Wireless OTA",
          priceEstimate: "+$3,600",
          requires: ["N991xD_5xD-233", "N991xD_5xD-307"],
          description: "LTE FDD 基站空口小区 ID、RSRP、RSRQ、RSSI 与同步信号测量（需 Option 233 和 307，推荐 235）。",
          englishDescription: "LTE FDD OTA cell scanning and demodulation. Requires Options 233 and 307; recommend 235."
        },
        {
          id: "N991xD_5xD-371",
          code: "Option 371",
          name: "LTE TDD 空口解调分析 (Over-the-Air LTE TDD)",
          englishName: "Over-the-Air (OTA) LTE TDD",
          category: "Wireless OTA",
          priceEstimate: "+$3,600",
          requires: ["N991xD_5xD-233", "N991xD_5xD-307"],
          description: "LTE TDD 基站空口小区 ID、RSRP、RSRQ、RSSI 与时隙同步分析（需 Option 233 和 307，推荐 235）。",
          englishDescription: "LTE TDD OTA cell scanning and demodulation. Requires Options 233 and 307; recommend 235."
        },
        {
          id: "N991xD_5xD-236",
          code: "Option 236",
          name: "干扰分析仪与瀑布图 (Interference Analyzer & Spectrogram)",
          englishName: "Interference Analyzer and Spectrogram",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,400",
          requires: ["N991xD_5xD-233"],
          description: "提供频谱瀑布图、轨迹录制回放与长时监测功能，快速定位间歇性射频干扰（需 Option 233）。",
          englishDescription: "Spectrogram, waterfall display, and trace recording/playback for interference hunting. Requires Option 233."
        },
        {
          id: "N991xD_5xD-238",
          code: "Option 238",
          name: "频谱分析时域选通 (Spectrum Analyzer Time Gating)",
          englishName: "Spectrum Analyzer Time Gating",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,100",
          requires: ["N991xD_5xD-233"],
          description: "针对 TDD 突发信号与脉冲雷达信号的时域门控频谱测量（需 Option 233）。",
          englishDescription: "Time-gated spectrum analysis for TDD and pulsed RF signals. Requires Option 233."
        },
        {
          id: "N991xD_5xD-312",
          code: "Option 312",
          name: "多信道功率扫描仪 (Channel Scanner)",
          englishName: "Channel Scanner",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,200",
          requires: ["N991xD_5xD-233"],
          description: "同时扫描多达 20 个自定义频率信道的功率电平，可联动地图 (352) 与 EMF (358)（需 Option 233）。",
          englishDescription: "Simultaneously scans up to 20 custom frequency channels; integrates with Mapping (352) and EMF (358). Requires Option 233."
        },
        {
          id: "N991xD_5xD-352",
          code: "Option 352",
          name: "室内外覆盖地图绘制 (Indoor and Outdoor Mapping)",
          englishName: "Indoor and Outdoor Mapping",
          category: "Wireless OTA",
          priceEstimate: "+$2,600",
          requires: ["N991xD_5xD-233", "N991xD_5xD-307"],
          description: "导入室内平面图或室外 GPS 地图实时绘制 5G/LTE/信道扫描信号覆盖热力图（需 Option 233、307 及至少一项 312/370/371/378）。",
          englishDescription: "Geo-referenced indoor/outdoor coverage mapping. Requires Options 233, 307, and at least one of 312/370/371/378."
        },
        {
          id: "N991xD_5xD-355",
          code: "Option 355",
          name: "模拟解调指标分析 (Analog Demodulation - AM/FM Metrics)",
          englishName: "Analog Demodulation",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,400",
          requires: ["N991xD_5xD-233"],
          description: "在标配 AM/FM 监听基础上增加载波功率、频偏、调制度、SINAD 与解调基带波形定量测量（需 Option 233）。",
          englishDescription: "Quantitative AM/FM demodulation metrics (carrier power, deviation, SINAD, baseband waveform). Requires Option 233."
        },
        {
          id: "N991xD_5xD-356",
          code: "Option 356",
          name: "噪声系数测量 (Noise Figure - NF)",
          englishName: "Noise Figure (NF)",
          category: "Spectrum Analysis",
          priceEstimate: "+$4,800",
          requires: ["N991xD_5xD-233", "N991xD_5xD-235", "N991xD_5xD-309"],
          description: "使用 Y 因子法高精度测量 LNA/变频器噪声系数与增益（需 Option 233、235、309 及 N9910X-713 线缆与噪声源）。",
          englishDescription: "Y-factor noise figure and gain measurements. Requires Options 233, 235, 309, N9910X-713 cable, and noise source."
        },
        {
          id: "N991xD_5xD-357",
          code: "Option 357",
          name: "内置脉冲发生器控制 (Pulse Generator)",
          englishName: "Pulse Generator",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,100",
          requires: ["N991xD_5xD-233"],
          description: "产生可调脉宽与重复频率的脉冲信号，用于现场雷达接收机与脉宽响应测试（需 Option 233）。",
          englishDescription: "Built-in pulse generator capability for field radar and pulsed stimulus tests. Requires Option 233."
        },
        {
          id: "N991xD_5xD-358",
          code: "Option 358",
          name: "电磁场辐射安全测量 (EMF Measurements)",
          englishName: "EMF Measurements",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,500",
          requires: ["N991xD_5xD-233"],
          description: "搭配 85572A 三轴各向同性天线进行 ICNIRP/FCC 电磁环境辐射安全合规测试（需 Option 233）。",
          englishDescription: "Electromagnetic field (EMF) exposure measurements using triaxial isotropic antenna (85572A). Requires Option 233."
        },
        {
          id: "N991xD_5xD-360",
          code: "Option 360",
          name: "5G 毫米波相控阵天线支持 (Phased Array Antenna Support - 仅 N995xD)",
          englishName: "Phased Array Antenna Support (N995xD Only)",
          category: "Wireless OTA",
          priceEstimate: "+$3,200",
          requires: ["N991xD_5xD-233"],
          description: "控制 Keysight 85571A 28 GHz 相控阵天线进行毫米波 3D 波束扫描与覆盖测试（仅限 N9950D/51D/52D/53D，需 Option 233）。",
          englishDescription: "Supports 85571A 5G phased array antenna for mmWave beam scanning. Available on N995xD models only; requires Option 233."
        },
        {
          id: "N991xD_5xD-361",
          code: "Option 361",
          name: "EMI 电磁干扰预兼容测量 (EMI Measurements)",
          englishName: "EMI Measurements",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,900",
          requires: ["N991xD_5xD-233"],
          description: "内置 CISPR 带宽、准峰值/平均值检波器及标准限值线，支持现场与实验室 EMI 诊断（需 Option 233）。",
          englishDescription: "CISPR EMI bandwidths, quasi-peak/average detectors, and limit lines for pre-compliance. Requires Option 233."
        },
        {
          id: "N991xD_5xD-366",
          code: "Option 366",
          name: "手动定向干扰查找 (Interference Finder - Manual Mode)",
          englishName: "Interference Finder (Manual Mode)",
          category: "Direction Finding",
          priceEstimate: "+$2,400",
          requires: ["N991xD_5xD-233", "N991xD_5xD-307"],
          description: "配合 85574A 手持定向天线（带电子罗盘）在地图上多点交汇定位干扰源（需 Option 233 和 307）。",
          englishDescription: "Manual interference triangulation on maps using 85574A directional antenna. Requires Options 233 and 307."
        },
        {
          id: "N991xD_5xD-390",
          code: "Option 390",
          name: "TDOA 到达时间差测向节点支持 (DF - TDOA Node Support)",
          englishName: "Directional Finding – TDOA Node Support",
          category: "Direction Finding",
          priceEstimate: "+$3,400",
          requires: ["N991xD_5xD-233"],
          description: "使 FieldFox 作为高精度 TDOA 分布式测向传感器节点接入 KSMS/S9911A 测向网络（需 Option 233）。",
          englishDescription: "Enables FieldFox as a TDOA direction finding node for geolocation networks. Requires Option 233."
        },
        {
          id: "N991xD_5xD-391",
          code: "Option 391",
          name: "AoA 到达角自动测向 (DF - Angle of Arrival)",
          englishName: "Directional Finding – Angle of Arrival (AoA)",
          category: "Direction Finding",
          priceEstimate: "+$3,900",
          requires: ["N991xD_5xD-233"],
          description: "配合 85573A 自动测向天线实现实时到达角 (AoA) 方位角测量与干扰定位（需 Option 233）。",
          englishDescription: "Real-time Angle of Arrival (AoA) direction finding with 85573A AoA antenna. Requires Option 233."
        },
        {
          id: "N991xD_5xD-209",
          code: "Option 209",
          name: "扩展距离传输分析 (ERTA - 需两台 FieldFox)",
          englishName: "Extended Range Transmission Analysis (ERTA)",
          category: "Spectrum Analysis",
          priceEstimate: "+$3,200",
          requires: ["N991xD_5xD-233", "N991xD_5xD-210"],
          description: "利用两台 FieldFox（一台作源、一台作接收机）测量超长距离电缆或波导标量插入损耗（需 Option 233 和 210，推荐 307）。",
          englishDescription: "Two-unit scalar insertion loss measurements over long distances. Requires Options 233 & 210; recommend 307."
        }
      ]
    },
    {
      id: "step5",
      stepNumber: 5,
      title: "功率测量与系统扩展功能选件",
      englishTitle: "Power Measurements & System Features",
      subtitle: "内置信道功率计、USB 功率传感器/脉冲峰值功率测量，以及 GPS 接收机、内置直流电源 (DCPS) 与移动端远程控制",
      englishSubtitle: "Built-in power meter, USB power sensor & pulse measurements, GPS receiver, DC power supply, and remote control.",
      type: "multiple",
      options: [
        {
          id: "N991xD_5xD-310",
          code: "Option 310",
          name: "内置功率计 (Built-in Power Meter)",
          englishName: "Built-in Power Meter",
          category: "Power Measurements",
          priceEstimate: "+$1,500",
          description: "无需外接功率探头即可直接利用主机射频端口进行高精度信道功率测量。",
          englishDescription: "Built-in channel power meter; no external USB power sensor required."
        },
        {
          id: "N991xD_5xD-302",
          code: "Option 302",
          name: "外部 USB 功率传感器支持 (USB Power Sensor Support)",
          englishName: "USB Power Sensor Support",
          category: "Power Measurements",
          priceEstimate: "+$1,400",
          description: "直连 Keysight U2000/U2020/U2040/U2050/U2060 系列 USB 功率探头进行高精度连续波平均功率测量。",
          englishDescription: "Supports Keysight USB power sensors for accurate CW power measurements."
        },
        {
          id: "N991xD_5xD-208",
          code: "Option 208",
          name: "USB 功率传感器扫频功率测量 (Power vs. Frequency)",
          englishName: "USB Power Sensor Meas. versus Frequency",
          category: "Power Measurements",
          priceEstimate: "+$1,600",
          requires: ["N991xD_5xD-302"],
          description: "配合 USB 功率探头绘制源功率、增益与接收功率随频率变化的扫描曲线，支持频偏模式（需 Option 302）。",
          englishDescription: "Swept-frequency source power, gain, and receiver power plots with USB sensor. Requires Option 302."
        },
        {
          id: "N991xD_5xD-330",
          code: "Option 330",
          name: "USB 峰值功率传感器脉冲测量 (Pulse Measurements)",
          englishName: "Pulse Meas. with USB Peak Power Sensor",
          category: "Power Measurements",
          priceEstimate: "+$2,200",
          requires: ["N991xD_5xD-302"],
          description: "配合 USB 峰值功率传感器测量脉冲峰值功率、上升/下降时间、脉宽、周期与 PRF 脉冲包络（需 Option 302）。",
          englishDescription: "Pulse profiling (peak power, rise/fall time, width, PRF) with USB peak power sensor. Requires Option 302."
        },
        {
          id: "N991xD_5xD-307",
          code: "Option 307",
          name: "内置 GPS 接收机 (Built-in GPS Receiver)",
          englishName: "GPS Receiver",
          category: "System Features",
          priceEstimate: "+$1,600",
          description: "提供精确频率参考驯服与地理位置坐标时间戳（OTA 路测 370/371/378 与地图 352 必选，建议搭配 N9910X-825 GPS 天线）。",
          englishDescription: "Built-in GPS receiver for frequency accuracy and geo-tagging (requires N9910X-825 antenna)."
        },
        {
          id: "N991xD_5xD-309",
          code: "Option 309",
          name: "内置直流偏置电源 (DC Power Supply - DCPS)",
          englishName: "DC Power Supply (DCPS)",
          category: "System Features",
          priceEstimate: "+$1,400",
          description: "内置 1V–32V 可调直流电源，可直接为 346 系列噪声源或外置放大器供电（噪声系数 356 必选，建议配 N9910X-713 线缆）。",
          englishDescription: "Variable 1–32 V DC bias supply for noise sources and amplifiers (required for NF Option 356)."
        },
        {
          id: "N991xD_5xD-030",
          code: "Option 030",
          name: "远程无线控制功能 (Remote Control Capability)",
          englishName: "Remote Control Capability",
          category: "System Features",
          priceEstimate: "+$900",
          description: "支持通过 iOS/Android 移动设备或 PC 远程无线镜像查看与操控 FieldFox 仪表。",
          englishDescription: "Remote viewing and control via iOS or Android mobile devices."
        }
      ]
    },
    {
      id: "step6",
      stepNumber: 6,
      title: "Windows 上位机高级信号分析与频谱管理软件",
      englishTitle: "Windows-Based Analysis & Spectrum Management Software",
      subtitle: "将 FieldFox D 系列连接至 PC，使用 PathWave 89600 VSA、Surveyor 4D、WaveJudge 及 KSMS 频谱监测软件",
      englishSubtitle: "Connect FieldFox D-Series to Windows PCs for PathWave 89600 VSA, Surveyor 4D, WaveJudge, and KSMS.",
      type: "multiple",
      options: [
        {
          id: "N991xD_5xD-89601C",
          code: "89601C",
          name: "PathWave 89600 VSA 矢量信号分析软件",
          englishName: "PathWave VSA (89600 VSA) Software",
          category: "Windows Software",
          priceEstimate: "+$12,000",
          requires: ["N991xD_5xD-233"],
          description: "业界标杆级多制式矢量调制解调分析软件，支持 75+ 种通信与雷达制式（需 Option 233，推荐配 B10 120 MHz 带宽）。",
          englishDescription: "Industry-standard multi-standard vector signal analysis software. Requires Option 233."
        },
        {
          id: "N991xD_5xD-N6820ES",
          code: "N6820ES",
          name: "Surveyor 4D 频谱监测与告警软件",
          englishName: "Surveyor 4D Software",
          category: "Windows Software",
          priceEstimate: "+$8,500",
          requires: ["N991xD_5xD-233", "N991xD_5xD-235", "N991xD_5xD-307"],
          description: "自动化电磁频谱监测、信号识别与异常告警系统（需 Option 233、235 和 307）。",
          englishDescription: "Automated spectrum monitoring, signal classification, and alerting software. Requires Options 233, 235, and 307."
        },
        {
          id: "N991xD_5xD-SJ002A",
          code: "SJ002A",
          name: "WaveJudge 无线协议与物理层联合分析套件",
          englishName: "WaveJudge Wireless Analyzer Toolset",
          category: "Windows Software",
          priceEstimate: "+$9,800",
          requires: ["N991xD_5xD-233"],
          description: "结合 RF 物理层波形与协议解码，深度排查 5G/LTE 无线网络干扰与掉话故障（需 Option 233）。",
          englishDescription: "Combined RF physical-layer and wireless protocol analysis toolset. Requires Option 233."
        },
        {
          id: "N991xD_5xD-S9910A",
          code: "S9910A",
          name: "Keysight 频谱管理软件 (KSMS)",
          englishName: "Keysight Spectrum Management Software (KSMS)",
          category: "Windows Software",
          priceEstimate: "+$7,500",
          requires: ["N991xD_5xD-233", "N991xD_5xD-235", "N991xD_5xD-307"],
          description: "集中式频谱监管与多节点测向控制平台，是 S9911A/S9912A 的基础软件（需 Option 233、235 和 307）。",
          englishDescription: "Centralized spectrum management platform. Requires Options 233, 235, and 307."
        },
        {
          id: "N991xD_5xD-S9911A",
          code: "S9911A",
          name: "KSMS TDOA 到达时间差测向模块",
          englishName: "Directional Finding - TDOA (KSMS Module)",
          category: "Windows Software",
          priceEstimate: "+$4,500",
          requires: ["N991xD_5xD-S9910A"],
          description: "在 KSMS 平台中实现多台 FieldFox 协同 TDOA 地理位置解算与热力定位（需 S9910A）。",
          englishDescription: "TDOA geolocation module for KSMS. Requires S9910A."
        },
        {
          id: "N991xD_5xD-S9912A",
          code: "S9912A",
          name: "KSMS AoA 到达角测向模块",
          englishName: "Directional Finding - AoA (KSMS Module)",
          category: "Windows Software",
          priceEstimate: "+$4,500",
          requires: ["N991xD_5xD-S9910A"],
          description: "在 KSMS 平台中实现基于 AoA 天线的实时方位角交汇测向定位（需 S9910A）。",
          englishDescription: "Angle of Arrival (AoA) direction finding module for KSMS. Requires S9910A."
        }
      ]
    },
    {
      id: "step7",
      stepNumber: 7,
      title: "毫米波扩频模块、校准件、专用天线与 KeysightCare 服务",
      englishTitle: "mmWave Extenders, Calibration Kits, Antennas & Services",
      subtitle: "选配 VDI 毫米波扩频模块（至 90 GHz）、精密机械/电子校准件、GPS/定向/相控阵天线及延保校准服务",
      englishSubtitle: "Add VDI mmWave extenders (up to 90 GHz), cal kits, GPS/DF/EMF/phased-array antennas, and KeysightCare services.",
      type: "multiple",
      options: [
        {
          id: "N991xD_5xD-VDI-W15",
          code: "N9910XVDI-W15",
          name: "VDI WR15 毫米波频段扩展模块 (50 至 75 GHz)",
          englishName: "WR15 Frequency Extender, 50 to 75 GHz (VDI PSAX)",
          category: "mmWave Extender",
          priceEstimate: "+$28,000",
          requires: ["N991xD_5xD-233"],
          description: "便携式 VDI WR15PSAX 扩频模块，将 FieldFox 频谱/RTSA/IQA/VSA 频率无缝扩展至 50–75 GHz V 波段。",
          englishDescription: "Portable WR15 (50–75 GHz) frequency extender supporting SA, RTSA, IQA, and 89600 VSA."
        },
        {
          id: "N991xD_5xD-VDI-W12",
          code: "N9910XVDI-W12",
          name: "VDI WR12 毫米波频段扩展模块 (60 至 90 GHz)",
          englishName: "WR12 Frequency Extender, 60 to 90 GHz (VDI PSAX)",
          category: "mmWave Extender",
          priceEstimate: "+$31,000",
          requires: ["N991xD_5xD-233"],
          description: "便携式 VDI WR12PSAX 扩频模块，覆盖 60–90 GHz E 波段（车载雷达 77 GHz 与 E-Band 微波回传首选）。",
          englishDescription: "Portable WR12 (60–90 GHz) frequency extender for 77 GHz automotive radar and E-band backhaul."
        },
        {
          id: "N991xD_5xD-85518A",
          code: "85518A / 85519A",
          name: "Type-N 四合一 OSLT 精密校准件 (DC–18 GHz)",
          englishName: "Type-N 4-in-1 OSLT Mechanical Cal Kit (DC to 18 GHz)",
          category: "Calibration Kit",
          priceEstimate: "+$3,900",
          description: "推荐用于 N9916D/N9917D 的一体式开路/短路/负载/直通校准件，显著缩短现场 VNA/CAT 校准时间。",
          englishDescription: "4-in-1 Open/Short/Load/Thru mechanical calibration kit for Type-N models (N9916D/17D)."
        },
        {
          id: "N991xD_5xD-85520A",
          code: "85520A / 85521A",
          name: "3.5 mm 四合一 OSLT 精密校准件 (DC–26.5 GHz)",
          englishName: "3.5 mm 4-in-1 OSLT Mechanical Cal Kit (DC to 26.5 GHz)",
          category: "Calibration Kit",
          priceEstimate: "+$5,200",
          description: "推荐用于 N9918D (26.5 GHz) 的 3.5 mm 精密四合一机械校准件。",
          englishDescription: "4-in-1 OSLT calibration kit for 3.5 mm 26.5 GHz analyzer (N9918D)."
        },
        {
          id: "N991xD_5xD-85563A",
          code: "85563A / 85564A",
          name: "2.4 mm 三合一 OSL 精密校准件 (DC–50 GHz)",
          englishName: "2.4 mm 3-in-1 OSL Mechanical Cal Kit (DC to 50 GHz)",
          category: "Calibration Kit",
          priceEstimate: "+$6,800",
          description: "推荐用于 N9950D/51D/52D (32/44/50 GHz) 的 2.4 mm 精密三合一机械校准件。",
          englishDescription: "3-in-1 OSL calibration kit for 2.4 mm models (N9950D/51D/52D)."
        },
        {
          id: "N991xD_5xD-N4694D",
          code: "N4694D",
          name: "1.85 mm 电子校准件 ECal (DC/10 MHz–67 GHz)",
          englishName: "N4694D 1.85 mm ECal Electronic Calibration Module (up to 67 GHz)",
          category: "Calibration Kit",
          priceEstimate: "+$14,500",
          description: "一键式全自动双端口电子校准模块，推荐用于 N9953D (54 GHz) 旗舰机型。",
          englishDescription: "One-connection automatic 2-port ECal module (1.85 mm, up to 67 GHz) for N9953D."
        },
        {
          id: "N991xD_5xD-825",
          code: "N9910X-825",
          name: "有源 GPS 外置天线 (SMA 接口)",
          englishName: "Active GPS Antenna, SMA (m)",
          category: "Accessories",
          priceEstimate: "+$280",
          description: "搭配 Option 307 内置 GPS 接收机使用，增强室内外卫星锁定速度。",
          englishDescription: "Active GPS antenna required for Option 307 GPS receiver."
        },
        {
          id: "N991xD_5xD-713",
          code: "N9910X-713",
          name: "噪声源供电专用 BNC 转 SMB 线缆",
          englishName: "BNC to SMB Cable for DCPS / Noise Source",
          category: "Accessories",
          priceEstimate: "+$220",
          description: "连接 Option 309 内置直流电源与 346 系列噪声源的专用线缆（噪声系数 Option 356 必配）。",
          englishDescription: "Required BNC-to-SMB cable for Option 309 DCPS and Option 356 Noise Figure."
        },
        {
          id: "N991xD_5xD-85574A",
          code: "85574A-100",
          name: "手持定向测向天线 (20 MHz–8.5 GHz，含电子罗盘)",
          englishName: "85574A-100 Handheld Direction Antenna (20 MHz–8.5 GHz)",
          category: "Antennas",
          priceEstimate: "+$4,900",
          description: "内置数字罗盘与前置放大器，配合 Option 366 进行高精度手持干扰查找。",
          englishDescription: "Handheld directional antenna with integrated digital compass for Option 366 interference hunting."
        },
        {
          id: "N991xD_5xD-85573A",
          code: "85573A-108",
          name: "AoA 自动测向天线套件 (20 MHz–8 GHz)",
          englishName: "85573A-108 Automatic DF AoA Antenna (20 MHz–8 GHz)",
          category: "Antennas",
          priceEstimate: "+$7,800",
          description: "配合 Option 391 实现实时到达角 (AoA) 自动测向（含射频线缆组件）。",
          englishDescription: "Automatic Angle of Arrival (AoA) DF antenna assembly for Option 391."
        },
        {
          id: "N991xD_5xD-85572A",
          code: "85572A-007",
          name: "EMF 三轴各向同性电磁辐射天线 (30 MHz–6 GHz)",
          englishName: "85572A-007 EMF Triaxial Isotropic Antenna (30 MHz–6 GHz)",
          category: "Antennas",
          priceEstimate: "+$3,600",
          description: "配合 Option 358 进行广谱电磁场辐射安全评估。",
          englishDescription: "Triaxial isotropic EMF antenna (30 MHz to 6 GHz) for Option 358."
        },
        {
          id: "N991xD_5xD-85571A",
          code: "85571A-028",
          name: "28 GHz 5G 毫米波相控阵天线",
          englishName: "85571A-028 5G Phased Array Antenna (28 GHz)",
          category: "Antennas",
          priceEstimate: "+$6,500",
          description: "配合 N995xD 与 Option 360 进行 28 GHz 5G FR2 毫米波波束成形与覆盖测试。",
          englishDescription: "28 GHz 5G phased array antenna for N995xD with Option 360."
        },
        {
          id: "N991xD_5xD-R55B3",
          code: "R-55B-001-3",
          name: "KeysightCare Enhanced 3 年延保与原厂校准服务 (推荐)",
          englishName: "KeysightCare Enhanced – Extend to 3 Years (Recommended)",
          category: "Services",
          priceEstimate: "+$3,200",
          description: "包含 3 年期优先技术支持、硬件维修保障与定期原厂计量校准服务。",
          englishDescription: "3-year KeysightCare Enhanced plan including priority technical support, warranty, and calibration."
        }
      ]
    }
  ]
};
