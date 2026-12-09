// Keysight FieldFox D-Series RF & Microwave Signal Analyzers (N9936D/37D/38D/60D/61D/62D/63D)
// Reference: Keysight Configuration Guide 3125-1447.EN (April 2026)

export const N993xD_6xD_DATA = {
  id: "N993xD_6xD",
  name: "FieldFox D-Series Signal Analyzers (N9936/37/38/60/61/62/63D)",
  subtitle: "14 / 18 / 26.5 / 32 / 44 / 50 / 54 GHz Handheld Signal & Real-Time Spectrum Analyzer (120 MHz BW)",
  family: "FieldFox D-Series Handheld Analyzers",
  docNumber: "3125-1447.EN",
  description: "全新一代 Keysight FieldFox D 系列手持式射频/微波信号分析仪（N9936D–N9963D），出厂标配全频段频谱分析仪 (9 kHz–54 GHz，可用至 5 kHz) 与 10 MHz 带宽，最高可扩展 120 MHz 实时频谱 (RTSA) 与双 SFP+ 10GbE 高速 I/Q 流传输，全面支持 5G NR OTA、干扰猎手、TDOA/AoA 测向及 90 GHz 毫米波扩频。",
  baseSpecs: {
    display: "Ruggedized High-Brightness Outdoor-Viewable Multi-Touch Display",
    processor: "Next-Gen D-Series High-Speed Processing Engine with Dual SFP+ (10 GbE)",
    storage: "Internal High-Speed Storage + USB 3.0 / DP Out & MicroSD",
    os: "FieldFox Embedded Real-Time Instrument OS (MIL-PRF-28800F Class 2 Rugged)",
    standardBandwidth: "10 MHz Standard SA Analysis Bandwidth (Upgradeable to 40 MHz / 120 MHz)",
    standardApps: "Full-Band Spectrum Analyzer Base Model (CP, OBW, ACP, SEM, AM/FM Tune & Listen) + AC/DC Adapter, Battery & Soft Case"
  },
  steps: [
    {
      id: "step1",
      stepNumber: 1,
      title: "选择信号分析仪机型与频率范围 (Select Signal Analyzer Model - Required)",
      englishTitle: "Select Signal Analyzer Model & Frequency Range",
      subtitle: "必选项：根据所需最高频率范围（14 至 54 GHz）选择对应的 FieldFox D 系列信号分析仪主机型号（标配频谱分析仪功能）",
      englishSubtitle: "Required. Select the FieldFox D-Series Signal Analyzer model (N9936D–N9963D) for your desired frequency range.",
      type: "single",
      options: [
        {
          id: "N993xD_6xD-N9936D",
          code: "N9936D",
          name: "N9936D — 14 GHz 手持式微波信号分析仪 (Type-N 接口)",
          englishName: "N9936D 14 GHz FieldFox Signal Analyzer",
          category: "Frequency",
          priceEstimate: "$19,800",
          freqMaxGHz: 14.0,
          description: "频率范围 9 kHz 至 14 GHz（可用至 5 kHz），标配频谱分析仪，测试端口为 Type-N (f) 接口。",
          englishDescription: "Frequency range: 9 kHz to 14 GHz (useable to 5 kHz). Test port connectors: Type-N (f)."
        },
        {
          id: "N993xD_6xD-N9937D",
          code: "N9937D",
          name: "N9937D — 18 GHz 手持式微波信号分析仪 (Type-N 接口)",
          englishName: "N9937D 18 GHz FieldFox Signal Analyzer",
          category: "Frequency",
          priceEstimate: "$23,500",
          freqMaxGHz: 18.0,
          description: "频率范围 9 kHz 至 18 GHz（可用至 5 kHz），标配频谱分析仪，测试端口为 Type-N (f) 接口。",
          englishDescription: "Frequency range: 9 kHz to 18 GHz (useable to 5 kHz). Test port connectors: Type-N (f)."
        },
        {
          id: "N993xD_6xD-N9938D",
          code: "N9938D",
          name: "N9938D — 26.5 GHz 手持式微波信号分析仪 (Type-N / 可选 3.5 mm)",
          englishName: "N9938D 26.5 GHz FieldFox Signal Analyzer",
          category: "Frequency",
          priceEstimate: "$28,500",
          freqMaxGHz: 26.5,
          description: "频率范围 9 kHz 至 26.5 GHz（可用至 5 kHz），标配 Type-N (f) 接口，下单时可选 Option 100 升级为 3.5 mm (m) 精密接口。",
          englishDescription: "Frequency range: 9 kHz to 26.5 GHz. Standard Type-N (f); order Option 100 for 3.5 mm (m) connectors."
        },
        {
          id: "N993xD_6xD-N9960D",
          code: "N9960D",
          name: "N9960D — 32 GHz 手持式毫米波信号分析仪 (2.4 mm 接口)",
          englishName: "N9960D 32 GHz FieldFox Signal Analyzer",
          category: "Frequency",
          priceEstimate: "$35,000",
          freqMaxGHz: 32.0,
          description: "频率范围 9 kHz 至 32 GHz（可用至 5 kHz），测试端口为 2.4 mm (m) 接口；无需外部混频器直测 5G NR FR2。",
          englishDescription: "Frequency range: 9 kHz to 32 GHz. Test port connectors: 2.4 mm (m). Direct 5G NR FR2 support."
        },
        {
          id: "N993xD_6xD-N9961D",
          code: "N9961D",
          name: "N9961D — 44 GHz 手持式毫米波信号分析仪 (2.4 mm 接口)",
          englishName: "N9961D 44 GHz FieldFox Signal Analyzer",
          category: "Frequency",
          priceEstimate: "$42,500",
          freqMaxGHz: 44.0,
          description: "频率范围 9 kHz 至 44 GHz（可用至 5 kHz），测试端口为 2.4 mm (m) 接口，覆盖卫星通信 Ka/Q 波段与 5G FR2。",
          englishDescription: "Frequency range: 9 kHz to 44 GHz. Test port connectors: 2.4 mm (m)."
        },
        {
          id: "N993xD_6xD-N9962D",
          code: "N9962D",
          name: "N9962D — 50 GHz 手持式毫米波信号分析仪 (2.4 mm 接口)",
          englishName: "N9962D 50 GHz FieldFox Signal Analyzer",
          category: "Frequency",
          priceEstimate: "$49,000",
          freqMaxGHz: 50.0,
          description: "频率范围 9 kHz 至 50 GHz（可用至 5 kHz），测试端口为 2.4 mm (m) 接口。",
          englishDescription: "Frequency range: 9 kHz to 50 GHz. Test port connectors: 2.4 mm (m)."
        },
        {
          id: "N993xD_6xD-N9963D",
          code: "N9963D",
          name: "N9963D — 54 GHz 旗舰手持式毫米波信号分析仪 (1.85 mm 接口)",
          englishName: "N9963D 54 GHz FieldFox Signal Analyzer",
          category: "Frequency",
          priceEstimate: "$54,500",
          freqMaxGHz: 54.0,
          description: "FieldFox D 系列最高频率信号分析仪：9 kHz 至 54 GHz，测试端口为 1.85 mm (m) 接口。",
          englishDescription: "Flagship 54 GHz handheld signal analyzer: 9 kHz to 54 GHz, 1.85 mm (m) connectors."
        }
      ]
    },
    {
      id: "step2",
      stepNumber: 2,
      title: "分析带宽、全频段跟踪源、前置放大器与射频接口",
      englishTitle: "Analysis Bandwidth, Tracking Generator, Preamp & Connectors",
      subtitle: "信号分析仪出厂已标配频谱分析功能与 10 MHz 带宽；按需扩展 40/120 MHz 带宽、全频段跟踪源 (220) 与前置放大器 (235)",
      englishSubtitle: "Spectrum Analyzer & 10 MHz BW are standard. Upgrade to 40/120 MHz BW, Full-band Tracking Generator (220), and Preamp (235).",
      type: "multiple",
      options: [
        {
          id: "N993xD_6xD-SA-STD",
          code: "Base SA + 10 MHz",
          name: "基础频谱分析仪 + 10 MHz 标配带宽 (出厂标配)",
          englishName: "Base Spectrum Analyzer + 10 MHz Analysis Bandwidth (Standard)",
          category: "Bandwidth",
          priceEstimate: "Standard",
          isStandard: true,
          description: "出厂标配全频段频谱分析（含信道功率、OBW、ACP、SEM、AM/FM 调谐监听、场强、天线因子及 10 MHz 中频带宽）。",
          englishDescription: "Standard base SA (CP, OBW, ACP, SEM, AM/FM tune & listen, field strength) with 10 MHz analysis bandwidth."
        },
        {
          id: "N993xD_6xD-B04",
          code: "Option B04",
          name: "40 MHz 分析带宽 (Analysis Bandwidth, 40 MHz)",
          englishName: "Analysis Bandwidth, 40 MHz",
          category: "Bandwidth",
          priceEstimate: "+$3,800",
          description: "将实时频谱、I/Q 分析与 VSA 解调带宽扩展至 40 MHz（推荐配合 350 RTSA / 351 IQA / 89601C 使用）。",
          englishDescription: "Upgrades analysis bandwidth to 40 MHz. Recommend Options 350, 351, or PathWave 89600 VSA."
        },
        {
          id: "N993xD_6xD-B10",
          code: "Option B10",
          name: "120 MHz 旗舰分析带宽 (Analysis Bandwidth, 120 MHz)",
          englishName: "Analysis Bandwidth, 120 MHz",
          category: "Bandwidth",
          priceEstimate: "+$7,900",
          description: "FieldFox D 系列最高 120 MHz 实时分析与 I/Q 流带宽（5G NR OTA 选件 378 必配）。",
          englishDescription: "Maximum 120 MHz analysis & IQ streaming bandwidth. Mandatory for 5G NR OTA (Option 378)."
        },
        {
          id: "N993xD_6xD-235",
          code: "Option 235",
          name: "全频段内部前置放大器 (Pre-amplifier)",
          englishName: "Pre-amplifier",
          category: "Preamplifier",
          priceEstimate: "+$2,600",
          description: "显著降低显示平均噪声电平 (DANL)，强烈推荐用于微弱信号监测、噪声系数 (356)、RTSA (350) 与 5G/LTE OTA。",
          englishDescription: "Full-band internal preamplifier for improved sensitivity; required for NF (356), Surveyor 4D, and KSMS."
        },
        {
          id: "N993xD_6xD-220",
          code: "Option 220",
          name: "全频段跟踪信号源 (Full-Band Tracking Generator)",
          englishName: "Full-Band Tracking Generator",
          category: "Spectrum Analysis",
          priceEstimate: "+$3,500",
          description: "为信号分析仪增加全频段 CW、CW 耦合与扫频跟踪源功能，支持滤波器/放大器标量传输测试（ERTA 选件 209 必配）。",
          englishDescription: "Full-band tracking generator (CW, CW coupled, and swept tracking modes). Required for Option 209 (ERTA)."
        },
        {
          id: "N993xD_6xD-100",
          code: "Option 100",
          name: "3.5 mm (m) 精密测试端口接口 (仅限 N9938D 订购时选配)",
          englishName: "3.5 mm (m) Test Port Connectors (N9938D Factory-Only)",
          category: "Hardware",
          priceEstimate: "+$1,200",
          description: "仅适用于 N9938D (26.5 GHz)：出厂将标配 Type-N (f) 替换为 3.5 mm (m) 精密接口，不支持后期升级。",
          englishDescription: "Factory-installed 3.5 mm (m) test ports instead of Type-N (f). Available on N9938D at time of purchase only."
        }
      ]
    },
    {
      id: "step3",
      stepNumber: 3,
      title: "高级频谱分析、RTSA、5G/LTE OTA 与干扰测向选件",
      englishTitle: "Advanced Spectrum, RTSA, 5G/LTE OTA & Direction Finding",
      subtitle: "选配实时频谱 (RTSA)、I/Q 流、噪声系数、5G NR/LTE 空口测量、EMI/EMF、ERTA 以及 TDOA/AoA 测向功能",
      englishSubtitle: "Select RTSA, IQ Analyzer/Streaming, Noise Figure, 5G NR/LTE OTA, EMI/EMF, ERTA, and TDOA/AoA direction finding.",
      type: "multiple",
      options: [
        {
          id: "N993xD_6xD-350",
          code: "Option 350",
          name: "实时频谱分析仪 (Real-Time Spectrum Analyzer - RTSA)",
          englishName: "Real-Time Spectrum Analyzer (RTSA)",
          category: "Spectrum Analysis",
          priceEstimate: "+$4,800",
          description: "高达 120 MHz 实时带宽，100% 捕获微秒级瞬态干扰、跳频与雷达脉冲信号（推荐配 235 与 B10）。",
          englishDescription: "Real-time spectrum analysis with density/spectrogram views. Recommend Option 235 & B10."
        },
        {
          id: "N993xD_6xD-351",
          code: "Option 351",
          name: "I/Q 矢量信号分析仪 (I/Q Analyzer - IQA)",
          englishName: "I/Q Analyzer (IQA)",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,900",
          description: "在手持仪表上直接捕获并查看 I/Q 波形、频谱与幅度/相位分布。",
          englishDescription: "Captures and analyzes I/Q data directly on FieldFox."
        },
        {
          id: "N993xD_6xD-353",
          code: "Option 353",
          name: "高速 I/Q 数据流输出 (IQ Streaming up to 120 MHz)",
          englishName: "IQ Streaming",
          category: "Spectrum Analysis",
          priceEstimate: "+$4,200",
          requires: ["N993xD_6xD-351"],
          description: "利用 D 系列双 SFP+ 10GbE 光口实现高达 120 MHz 带宽的无间断 I/Q 数据流录制与回传（需 Option 351）。",
          englishDescription: "Continuous IQ data streaming over D-Series 10GbE SFP+ up to 120 MHz (with B10). Requires Option 351."
        },
        {
          id: "N993xD_6xD-378",
          code: "Option 378",
          name: "5G NR 空口解调分析 (Over-the-Air 5G NR)",
          englishName: "Over-the-Air (OTA) 5G NR",
          category: "Wireless OTA",
          priceEstimate: "+$6,500",
          requires: ["N993xD_6xD-B10", "N993xD_6xD-307"],
          description: "支持 5G NR FR1 与 FR2 毫米波 SSB 波束扫描、PCI、RSRP/RSRQ/SINR 解调（需 B10 和 307，N996xD 无需外部混频器直测 FR2）。",
          englishDescription: "5G NR OTA demodulation (PCI, SSB beams, RSRP/RSRQ/SINR). Requires B10 & 307; recommend 235."
        },
        {
          id: "N993xD_6xD-370",
          code: "Option 370",
          name: "LTE FDD 空口解调分析 (Over-the-Air LTE FDD)",
          englishName: "Over-the-Air (OTA) LTE FDD",
          category: "Wireless OTA",
          priceEstimate: "+$3,600",
          requires: ["N993xD_6xD-307"],
          description: "LTE FDD 基站空口小区 ID、RSRP、RSRQ、RSSI 与同步信号测量（需 Option 307，推荐 235）。",
          englishDescription: "LTE FDD OTA cell scanning and demodulation. Requires Option 307; recommend 235."
        },
        {
          id: "N993xD_6xD-371",
          code: "Option 371",
          name: "LTE TDD 空口解调分析 (Over-the-Air LTE TDD)",
          englishName: "Over-the-Air (OTA) LTE TDD",
          category: "Wireless OTA",
          priceEstimate: "+$3,600",
          requires: ["N993xD_6xD-307"],
          description: "LTE TDD 基站空口小区 ID、RSRP、RSRQ、RSSI 与时隙同步分析（需 Option 307，推荐 235）。",
          englishDescription: "LTE TDD OTA cell scanning and demodulation. Requires Option 307; recommend 235."
        },
        {
          id: "N993xD_6xD-236",
          code: "Option 236",
          name: "干扰分析仪与瀑布图 (Interference Analyzer & Spectrogram)",
          englishName: "Interference Analyzer and Spectrogram",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,400",
          description: "提供频谱瀑布图、轨迹录制回放与长时监测功能，快速定位间歇性射频干扰。",
          englishDescription: "Spectrogram, waterfall display, and trace recording/playback for interference hunting."
        },
        {
          id: "N993xD_6xD-238",
          code: "Option 238",
          name: "频谱分析时域选通 (Spectrum Analyzer Time Gating)",
          englishName: "Spectrum Analyzer Time Gating",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,100",
          description: "针对 TDD 突发信号与脉冲雷达信号的时域门控频谱测量。",
          englishDescription: "Time-gated spectrum analysis for TDD and pulsed RF signals."
        },
        {
          id: "N993xD_6xD-312",
          code: "Option 312",
          name: "多信道功率扫描仪 (Channel Scanner)",
          englishName: "Channel Scanner",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,200",
          description: "同时扫描多达 20 个自定义频率信道的功率电平，可联动地图 (352) 与 EMF (358)。",
          englishDescription: "Simultaneously scans up to 20 custom frequency channels."
        },
        {
          id: "N993xD_6xD-352",
          code: "Option 352",
          name: "室内外覆盖地图绘制 (Indoor and Outdoor Mapping)",
          englishName: "Indoor and Outdoor Mapping",
          category: "Wireless OTA",
          priceEstimate: "+$2,600",
          requires: ["N993xD_6xD-307"],
          description: "导入室内平面图或室外 GPS 地图实时绘制 5G/LTE/信道扫描覆盖热力图（需 Option 307 及至少一项 312/360/370/371/378）。",
          englishDescription: "Geo-referenced indoor/outdoor coverage mapping. Requires Option 307 and at least one of 312/360/370/371/378."
        },
        {
          id: "N993xD_6xD-355",
          code: "Option 355",
          name: "模拟解调指标分析 (Analog Demodulation - AM/FM Metrics)",
          englishName: "Analog Demodulation",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,400",
          description: "在标配 AM/FM 调谐监听基础上增加载波功率、频偏、调制度、SINAD 与解调基带波形定量测量。",
          englishDescription: "Quantitative AM/FM demodulation metrics (carrier power, deviation, SINAD, baseband waveform)."
        },
        {
          id: "N993xD_6xD-356",
          code: "Option 356",
          name: "噪声系数测量 (Noise Figure - NF)",
          englishName: "Noise Figure (NF)",
          category: "Spectrum Analysis",
          priceEstimate: "+$4,800",
          requires: ["N993xD_6xD-235", "N993xD_6xD-309"],
          description: "使用 Y 因子法高精度测量 LNA/变频器噪声系数与增益（需 Option 235、309 及 N9910X-713 线缆与噪声源）。",
          englishDescription: "Y-factor noise figure and gain measurements. Requires Options 235, 309, N9910X-713 cable, and noise source."
        },
        {
          id: "N993xD_6xD-357",
          code: "Option 357",
          name: "内置脉冲发生器控制 (Pulse Generator)",
          englishName: "Pulse Generator",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,100",
          description: "产生可调脉宽与重复频率的脉冲信号，用于现场雷达接收机与脉宽响应测试。",
          englishDescription: "Built-in pulse generator capability for field radar and pulsed stimulus tests."
        },
        {
          id: "N993xD_6xD-358",
          code: "Option 358",
          name: "电磁场辐射安全测量 (EMF Measurements)",
          englishName: "EMF Measurements",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,500",
          description: "搭配 85572A 三轴各向同性天线进行 ICNIRP/FCC 电磁环境辐射安全合规测试。",
          englishDescription: "Electromagnetic field (EMF) exposure measurements using triaxial isotropic antenna (85572A)."
        },
        {
          id: "N993xD_6xD-360",
          code: "Option 360",
          name: "5G 毫米波相控阵天线支持 (Phased Array Antenna Support - 仅 N996xD)",
          englishName: "Phased Array Antenna Support (N996xD Only)",
          category: "Wireless OTA",
          priceEstimate: "+$3,200",
          description: "控制 Keysight 85571A 28 GHz 相控阵天线进行毫米波 3D 波束扫描与覆盖测试（仅限 N9960D/61D/62D/63D）。",
          englishDescription: "Supports 85571A 5G phased array antenna for mmWave beam scanning. Available on N996xD models only."
        },
        {
          id: "N993xD_6xD-361",
          code: "Option 361",
          name: "EMI 电磁干扰预兼容测量 (EMI Measurements)",
          englishName: "EMI Measurements",
          category: "Spectrum Analysis",
          priceEstimate: "+$2,900",
          description: "内置 CISPR 带宽、准峰值/平均值检波器及标准限值线，支持现场与实验室 EMI 诊断。",
          englishDescription: "CISPR EMI bandwidths, quasi-peak/average detectors, and limit lines for pre-compliance."
        },
        {
          id: "N993xD_6xD-366",
          code: "Option 366",
          name: "手动定向干扰查找 (Interference Finder - Manual Mode)",
          englishName: "Interference Finder (Manual Mode)",
          category: "Direction Finding",
          priceEstimate: "+$2,400",
          requires: ["N993xD_6xD-307"],
          description: "配合 85574A 手持定向天线（带电子罗盘）在地图上多点交汇定位干扰源（需 Option 307）。",
          englishDescription: "Manual interference triangulation on maps using 85574A directional antenna. Requires Option 307."
        },
        {
          id: "N993xD_6xD-390",
          code: "Option 390",
          name: "TDOA 到达时间差测向节点支持 (DF - TDOA Node Support)",
          englishName: "Directional Finding – TDOA Node Support",
          category: "Direction Finding",
          priceEstimate: "+$3,400",
          description: "使 FieldFox 作为高精度 TDOA 分布式测向传感器节点接入 KSMS/S9911A 测向网络。",
          englishDescription: "Enables FieldFox as a TDOA direction finding node for geolocation networks."
        },
        {
          id: "N993xD_6xD-391",
          code: "Option 391",
          name: "AoA 到达角自动测向 (DF - Angle of Arrival)",
          englishName: "Directional Finding – Angle of Arrival (AoA)",
          category: "Direction Finding",
          priceEstimate: "+$3,900",
          description: "配合 85573A 自动测向天线实现实时到达角 (AoA) 方位角测量与干扰定位。",
          englishDescription: "Real-time Angle of Arrival (AoA) direction finding with 85573A AoA antenna."
        },
        {
          id: "N993xD_6xD-209",
          code: "Option 209",
          name: "扩展距离传输分析 (ERTA - 需两台 FieldFox)",
          englishName: "Extended Range Transmission Analysis (ERTA)",
          category: "Spectrum Analysis",
          priceEstimate: "+$3,200",
          requires: ["N993xD_6xD-220"],
          description: "利用两台 FieldFox（一台作源、一台作接收机）测量超长距离电缆或波导标量插入损耗（需 Option 220 跟踪源，推荐 307）。",
          englishDescription: "Two-unit scalar insertion loss measurements over long distances. Requires Option 220; recommend 307."
        }
      ]
    },
    {
      id: "step4",
      stepNumber: 4,
      title: "功率测量与系统扩展功能选件",
      englishTitle: "Power Measurements & System Features",
      subtitle: "内置信道功率计、USB 功率传感器/脉冲峰值功率测量，以及 GPS 接收机、内置直流电源 (DCPS) 与远程控制",
      englishSubtitle: "Built-in power meter, USB power sensor & pulse measurements, GPS receiver, DC power supply, and remote control.",
      type: "multiple",
      options: [
        {
          id: "N993xD_6xD-310",
          code: "Option 310",
          name: "内置功率计 (Built-in Power Meter)",
          englishName: "Built-in Power Meter",
          category: "Power Measurements",
          priceEstimate: "+$1,500",
          description: "无需外接功率探头即可直接利用主机射频端口进行高精度信道功率测量。",
          englishDescription: "Built-in channel power meter; no external USB power sensor required."
        },
        {
          id: "N993xD_6xD-302",
          code: "Option 302",
          name: "外部 USB 功率传感器支持 (USB Power Sensor Support)",
          englishName: "USB Power Sensor Support",
          category: "Power Measurements",
          priceEstimate: "+$1,400",
          description: "直连 Keysight U2000/U2020/U2040/U2050/U2060 系列 USB 功率探头进行高精度连续波平均功率测量。",
          englishDescription: "Supports Keysight USB power sensors for accurate CW power measurements."
        },
        {
          id: "N993xD_6xD-208",
          code: "Option 208",
          name: "USB 功率传感器扫频功率测量 (Power vs. Frequency)",
          englishName: "USB Power Sensor Meas. versus Frequency",
          category: "Power Measurements",
          priceEstimate: "+$1,600",
          requires: ["N993xD_6xD-302"],
          description: "配合 USB 功率探头绘制源功率、增益与接收功率随频率变化的扫描曲线（需 Option 302）。",
          englishDescription: "Swept-frequency source power, gain, and receiver power plots with USB sensor. Requires Option 302."
        },
        {
          id: "N993xD_6xD-330",
          code: "Option 330",
          name: "USB 峰值功率传感器脉冲测量 (Pulse Measurements)",
          englishName: "Pulse Meas. with USB Peak Power Sensor",
          category: "Power Measurements",
          priceEstimate: "+$2,200",
          requires: ["N993xD_6xD-302"],
          description: "配合 USB 峰值功率传感器测量脉冲峰值功率、上升/下降时间、脉宽、周期与 PRF（需 Option 302）。",
          englishDescription: "Pulse profiling (peak power, rise/fall time, width, PRF) with USB peak power sensor. Requires Option 302."
        },
        {
          id: "N993xD_6xD-307",
          code: "Option 307",
          name: "内置 GPS 接收机 (Built-in GPS Receiver)",
          englishName: "GPS Receiver",
          category: "System Features",
          priceEstimate: "+$1,600",
          description: "提供精确频率参考驯服与地理位置坐标时间戳（OTA 路测 370/371/378 与地图 352 必选，建议搭配 N9910X-825 GPS 天线）。",
          englishDescription: "Built-in GPS receiver for frequency accuracy and geo-tagging (requires N9910X-825 antenna)."
        },
        {
          id: "N993xD_6xD-309",
          code: "Option 309",
          name: "内置直流偏置电源 (DC Power Supply - DCPS)",
          englishName: "DC Power Supply (DCPS)",
          category: "System Features",
          priceEstimate: "+$1,400",
          description: "内置 1V–32V 可调直流电源，可直接为 346 系列噪声源或外置放大器供电（噪声系数 356 必选，建议配 N9910X-713 线缆）。",
          englishDescription: "Variable 1–32 V DC bias supply for noise sources and amplifiers (required for NF Option 356)."
        },
        {
          id: "N993xD_6xD-030",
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
      id: "step5",
      stepNumber: 5,
      title: "Windows 上位机高级信号分析与频谱管理软件",
      englishTitle: "Windows-Based Analysis & Spectrum Management Software",
      subtitle: "将 FieldFox D 系列连接至 PC，使用 PathWave 89600 VSA、Surveyor 4D、WaveJudge 及 KSMS 频谱监测软件",
      englishSubtitle: "Connect FieldFox D-Series to Windows PCs for PathWave 89600 VSA, Surveyor 4D, WaveJudge, and KSMS.",
      type: "multiple",
      options: [
        {
          id: "N993xD_6xD-89601C",
          code: "89601C",
          name: "PathWave 89600 VSA 矢量信号分析软件",
          englishName: "PathWave VSA (89600 VSA) Software",
          category: "Windows Software",
          priceEstimate: "+$12,000",
          description: "业界标杆级多制式矢量调制解调分析软件，支持 75+ 种通信与雷达制式（推荐配 B10 120 MHz 带宽）。",
          englishDescription: "Industry-standard multi-standard vector signal analysis software."
        },
        {
          id: "N993xD_6xD-N6820ES",
          code: "N6820ES",
          name: "Surveyor 4D 频谱监测与告警软件",
          englishName: "Surveyor 4D Software",
          category: "Windows Software",
          priceEstimate: "+$8,500",
          requires: ["N993xD_6xD-235", "N993xD_6xD-307"],
          description: "自动化电磁频谱监测、信号识别与异常告警系统（需 Option 235 和 307）。",
          englishDescription: "Automated spectrum monitoring, signal classification, and alerting software. Requires Options 235 and 307."
        },
        {
          id: "N993xD_6xD-SJ002A",
          code: "SJ002A",
          name: "WaveJudge 无线协议与物理层联合分析套件",
          englishName: "WaveJudge Wireless Analyzer Toolset",
          category: "Windows Software",
          priceEstimate: "+$9,800",
          description: "结合 RF 物理层波形与协议解码，深度排查 5G/LTE 无线网络干扰与掉话故障。",
          englishDescription: "Combined RF physical-layer and wireless protocol analysis toolset."
        },
        {
          id: "N993xD_6xD-S9910A",
          code: "S9910A",
          name: "Keysight 频谱管理软件 (KSMS)",
          englishName: "Keysight Spectrum Management Software (KSMS)",
          category: "Windows Software",
          priceEstimate: "+$7,500",
          requires: ["N993xD_6xD-235", "N993xD_6xD-307"],
          description: "集中式频谱监管与多节点测向控制平台，是 S9911A/S9912A 的基础软件（需 Option 235 和 307）。",
          englishDescription: "Centralized spectrum management platform. Requires Options 235 and 307."
        },
        {
          id: "N993xD_6xD-S9911A",
          code: "S9911A",
          name: "KSMS TDOA 到达时间差测向模块",
          englishName: "Directional Finding - TDOA (KSMS Module)",
          category: "Windows Software",
          priceEstimate: "+$4,500",
          requires: ["N993xD_6xD-S9910A"],
          description: "在 KSMS 平台中实现多台 FieldFox 协同 TDOA 地理位置解算与热力定位（需 S9910A）。",
          englishDescription: "TDOA geolocation module for KSMS. Requires S9910A."
        },
        {
          id: "N993xD_6xD-S9912A",
          code: "S9912A",
          name: "KSMS AoA 到达角测向模块",
          englishName: "Directional Finding - AoA (KSMS Module)",
          category: "Windows Software",
          priceEstimate: "+$4,500",
          requires: ["N993xD_6xD-S9910A"],
          description: "在 KSMS 平台中实现基于 AoA 天线的实时方位角交汇测向定位（需 S9910A）。",
          englishDescription: "Angle of Arrival (AoA) direction finding module for KSMS. Requires S9910A."
        }
      ]
    },
    {
      id: "step6",
      stepNumber: 6,
      title: "毫米波扩频模块、专用天线、附件与 KeysightCare 服务",
      englishTitle: "mmWave Extenders, Antennas, Accessories & KeysightCare",
      subtitle: "选配 VDI 毫米波扩频模块（至 90 GHz）、GPS/定向/相控阵天线、噪声源线缆及延保校准服务",
      englishSubtitle: "Add VDI mmWave extenders (up to 90 GHz), GPS/DF/EMF/phased-array antennas, cables, and KeysightCare.",
      type: "multiple",
      options: [
        {
          id: "N993xD_6xD-VDI-W15",
          code: "N9910XVDI-W15",
          name: "VDI WR15 毫米波频段扩展模块 (50 至 75 GHz)",
          englishName: "WR15 Frequency Extender, 50 to 75 GHz (VDI PSAX)",
          category: "mmWave Extender",
          priceEstimate: "+$28,000",
          description: "便携式 VDI WR15PSAX 扩频模块，将 FieldFox 频谱/RTSA/IQA/VSA 频率无缝扩展至 50–75 GHz V 波段。",
          englishDescription: "Portable WR15 (50–75 GHz) frequency extender supporting SA, RTSA, IQA, and 89600 VSA."
        },
        {
          id: "N993xD_6xD-VDI-W12",
          code: "N9910XVDI-W12",
          name: "VDI WR12 毫米波频段扩展模块 (60 至 90 GHz)",
          englishName: "WR12 Frequency Extender, 60 to 90 GHz (VDI PSAX)",
          category: "mmWave Extender",
          priceEstimate: "+$31,000",
          description: "便携式 VDI WR12PSAX 扩频模块，覆盖 60–90 GHz E 波段（车载雷达 77 GHz 与 E-Band 微波回传首选）。",
          englishDescription: "Portable WR12 (60–90 GHz) frequency extender for 77 GHz automotive radar and E-band backhaul."
        },
        {
          id: "N993xD_6xD-825",
          code: "N9910X-825",
          name: "有源 GPS 外置天线 (SMA 接口)",
          englishName: "Active GPS Antenna, SMA (m)",
          category: "Accessories",
          priceEstimate: "+$280",
          description: "搭配 Option 307 内置 GPS 接收机使用，增强室内外卫星锁定速度。",
          englishDescription: "Active GPS antenna required for Option 307 GPS receiver."
        },
        {
          id: "N993xD_6xD-713",
          code: "N9910X-713",
          name: "噪声源供电专用 BNC 转 SMB 线缆",
          englishName: "BNC to SMB Cable for DCPS / Noise Source",
          category: "Accessories",
          priceEstimate: "+$220",
          description: "连接 Option 309 内置直流电源与 346 系列噪声源的专用线缆（噪声系数 Option 356 必配）。",
          englishDescription: "Required BNC-to-SMB cable for Option 309 DCPS and Option 356 Noise Figure."
        },
        {
          id: "N993xD_6xD-85574A",
          code: "85574A-100",
          name: "手持定向测向天线 (20 MHz–8.5 GHz，含电子罗盘)",
          englishName: "85574A-100 Handheld Direction Antenna (20 MHz–8.5 GHz)",
          category: "Antennas",
          priceEstimate: "+$4,900",
          description: "内置数字罗盘与前置放大器，配合 Option 366 进行高精度手持干扰查找。",
          englishDescription: "Handheld directional antenna with integrated digital compass for Option 366 interference hunting."
        },
        {
          id: "N993xD_6xD-85573A",
          code: "85573A-108",
          name: "AoA 自动测向天线套件 (20 MHz–8 GHz)",
          englishName: "85573A-108 Automatic DF AoA Antenna (20 MHz–8 GHz)",
          category: "Antennas",
          priceEstimate: "+$7,800",
          description: "配合 Option 391 实现实时到达角 (AoA) 自动测向（含射频线缆组件）。",
          englishDescription: "Automatic Angle of Arrival (AoA) DF antenna assembly for Option 391."
        },
        {
          id: "N993xD_6xD-85572A",
          code: "85572A-007",
          name: "EMF 三轴各向同性电磁辐射天线 (30 MHz–6 GHz)",
          englishName: "85572A-007 EMF Triaxial Isotropic Antenna (30 MHz–6 GHz)",
          category: "Antennas",
          priceEstimate: "+$3,600",
          description: "配合 Option 358 进行广谱电磁场辐射安全评估。",
          englishDescription: "Triaxial isotropic EMF antenna (30 MHz to 6 GHz) for Option 358."
        },
        {
          id: "N993xD_6xD-85571A",
          code: "85571A-028",
          name: "28 GHz 5G 毫米波相控阵天线",
          englishName: "85571A-028 5G Phased Array Antenna (28 GHz)",
          category: "Antennas",
          priceEstimate: "+$6,500",
          description: "配合 N996xD 与 Option 360 进行 28 GHz 5G FR2 毫米波波束成形与覆盖测试。",
          englishDescription: "28 GHz 5G phased array antenna for N996xD with Option 360."
        },
        {
          id: "N993xD_6xD-R55B3",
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
