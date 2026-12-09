// Keysight PathWave Vector Signal Analysis (89600 VSA) Software & Subscription Bundles Promotion
// References: 5990-6386EN (Nov 2026) & 3121-1120.EN (Subscription Bundles Promotion, valid through May 31, 2027)

export const VSA_89600_DATA = {
  id: "89600_VSA",
  name: "PathWave Vector Signal Analysis (89600 VSA) Software",
  subtitle: "2025 U1+ Tiered Core (Essentials / Standard / Advanced) + 75+ Demod Apps + Subscription Bundles (Save up to 30%)",
  family: "PathWave Test & Measurement Software",
  docNumber: "5990-6386EN / 3121-1120.EN",
  description: "Keysight 89600 VSA 矢量信号分析软件是业界标杆级多制式解调与矢量信号分析平台，支持连接 45+ 种 Keysight 硬件平台（400+ 款信号分析仪、示波器、逻辑分析仪、收发信机、数字化仪、VNA 与射频传感器）及 EDA (ADS / SystemVue)。支持全新分级核心授权 (89601201C/202C/203C) 以及限时优惠高达 30% 的订阅套装促销（Pick-2 享 20%、Pick-3 享 25%、Pick-5 享 30%，有效期至 2027 年 5 月 31 日）。",
  baseSpecs: {
    display: "Windows 10/11 PC or Embedded Windows-Based Keysight Instrument",
    processor: "1 GHz+ CPU (>2 GHz Recommended) / 16 GB RAM Recommended",
    storage: "3 GB Minimum Available Hard Disk Space / LAN, GPIB, USB",
    os: "Windows 10 (64-bit) / Windows 11 (Floating Server also supports Red Hat Linux 64-bit)",
    standardBandwidth: "Tier-Dependent: 160 MHz (Essentials) / 2.16 GHz (Standard) / Unlimited (Advanced)",
    standardApps: "Up to 409,601-pt FFT, AM/FM/PM Demod, Multi-Tone Group Delay, Recording & Playback, 45+ HW Platforms"
  },
  steps: [
    {
      id: "step1",
      stepNumber: 1,
      title: "选择基础矢量信号分析与硬件连接分级核心 (Select Core Tier - Required)",
      englishTitle: "Select Basic VSA & Hardware Connectivity Tiered Core (Required)",
      subtitle: "必选项：自 VSA 2025 U1 (29.20) 起引入 Essentials / Standard / Advanced 三档核心授权，并兼容老用户 89601200C；若订购预定义订阅套装 (89601C–89604C) 则已内置 89601202C",
      englishSubtitle: "Required. Choose one core tier (Advanced, Standard, Essentials, or Legacy 89601200C). Pre-defined packages 89601C–89604C already include 89601202C.",
      type: "single",
      options: [
        {
          id: "89600_VSA-89601201C",
          code: "89601201C",
          name: "Advanced 旗舰全功能核心 (无频率/带宽限制 / 最高 64 通道 / 512 并发实例)",
          englishName: "Advanced Vector Signal Analysis & Hardware Connectivity (All-Inclusive)",
          category: "Core Tier",
          priceEstimate: "$16,500",
          freqMaxGHz: 110.0,
          supportsLicense: true,
          description: "旗舰全功能版：无中心频率与分析带宽限制，最高支持 64 通道相干采集与 512 个并行分析实例，支持 409,601 点 FFT、AM/FM/PM 解调、AM/AM/AM/PM 功放测试、多音群时延及 45+ 硬件平台直连。",
          englishDescription: "All-inclusive Advanced tier: no frequency/bandwidth limits, up to 64 channels and 512 parallel instances, 409,601-pt FFT, 45+ HW platforms."
        },
        {
          id: "89600_VSA-89601202C",
          code: "89601202C",
          name: "Standard 标准版核心 (≤55 GHz / ≤2.16 GHz 带宽 / 最高 4 通道 / 4 并发实例)",
          englishName: "Standard Vector Signal Analysis (up to 55 GHz, 2.16 GHz BW, 4-Ch)",
          category: "Core Tier",
          priceEstimate: "$11,500",
          freqMaxGHz: 55.0,
          supportsLicense: true,
          description: "主流标准版：支持最高 55 GHz 中心频率、2.16 GHz IF/BBIQ 分析带宽、最高 4 通道与 4 个并行实例；后期可通过 89601201U 升级至无限制 Advanced 旗舰版。",
          englishDescription: "Standard tier: up to 55 GHz center freq, 2.16 GHz IF/BBIQ BW, 4 channels, 4 parallel instances. Upgradeable to Advanced via 89601201U."
        },
        {
          id: "89600_VSA-89601203C",
          code: "89601203C",
          name: "Essentials 基础版核心 (≤8 GHz / ≤160 MHz 带宽 / 单通道 / 单实例)",
          englishName: "Essentials Vector Signal Analysis (up to 8 GHz, 160 MHz BW, 1-Ch)",
          category: "Core Tier",
          priceEstimate: "$6,800",
          freqMaxGHz: 8.0,
          supportsLicense: true,
          description: "高性价比入门版：支持最高 8 GHz 中心频率、160 MHz IF/BBIQ 带宽、单通道与单实例，适合 Sub-6 GHz、Wi-Fi 6/6E 与通用数字调制教学/研发。",
          englishDescription: "Essentials tier: up to 8 GHz center freq, 160 MHz IF/BBIQ BW, single channel, single instance."
        },
        {
          id: "89600_VSA-89601200C",
          code: "89601200C",
          name: "Legacy Advanced 经典旗舰核心 (无缝等同 89601201C，兼容 VSA2019 U1+)",
          englishName: "Legacy Advanced Vector Signal Analysis (Seamless Transition to 89601201C)",
          category: "Core Tier",
          priceEstimate: "$16,500",
          freqMaxGHz: 110.0,
          supportsLicense: true,
          description: "面向存量老用户的经典无限制版本，自动无缝过渡等同于 Advanced 档位 (89601201C)，无频率与带宽上限，最高 64 通道 / 512 实例。",
          englishDescription: "Legacy Advanced license seamlessly transitioning to 89601201C with no frequency/BW limits, up to 64 channels and 512 instances."
        }
      ]
    },
    {
      id: "step2",
      stepNumber: 2,
      title: "通用调制解调、ccEVM、多通道扩展与硬件连接选件",
      englishTitle: "General Purpose, ccEVM, Multi-Channel & Connectivity Options",
      subtitle: "数字调制 (40+ 制式)、FlexFrame、自定义 OFDM、PowerSuite、ccEVM/IQ-NC 噪声抵消、8/64 端口相干扩展及 DIFI/第三方硬件连接",
      englishSubtitle: "Digital demod (>40 formats), FlexFrame, Custom OFDM, PowerSuite, ccEVM/IQ-NC, 8/64-port phase coherent expanders, and DIFI/multi-vendor.",
      type: "multiple",
      options: [
        {
          id: "89600_VSA-89601AYAC",
          code: "89601AYAC",
          name: "通用数字调制分析 (Digital Modulation Analysis >40 制式)",
          englishName: "Digital Modulation Analysis (>40 Formats, Custom IQ & FlexFrame)",
          category: "General Purpose",
          priceEstimate: "+$4,800",
          supportsLicense: true,
          description: "支持 40+ 种数字调制制式（APSK、GSM/EDGE、ZigBee FSK、Bluetooth BR、APCO25、802.15.3d、SOQPSK、TEDS）、自定义 IQ 星座图与 Flexible Frame 灵活帧分析。",
          englishDescription: "Analysis of >40 modulation formats, custom APSK/IQ constellations, TEDS, multi-tone group delay, and Flexible Frame."
        },
        {
          id: "89600_VSA-89602AYAC",
          code: "89602AYAC",
          name: "Flex Frame 灵活帧波形生成 (需 89601AYAC)",
          englishName: "Flex Frame Waveform Generation",
          category: "General Purpose",
          priceEstimate: "+$2,800",
          requires: ["89600_VSA-89601AYAC"],
          supportsLicense: true,
          description: "根据 FlexFrame 参数生成理想信号，支持添加预失真、IQ 损伤与 AWGN，并在 VSA 中回放或下载至信号源（需 89601AYAC）。",
          englishDescription: "Generates ideal FlexFrame waveforms with predistortion, IQ impairments, and AWGN for playback or signal generator download. Requires 89601AYAC."
        },
        {
          id: "89600_VSA-89601BHFC",
          code: "89601BHFC",
          name: "自定义 OFDM 调制分析 (Custom OFDM Modulation Analysis)",
          englishName: "Custom OFDM Modulation Analysis",
          category: "General Purpose",
          priceEstimate: "+$5,200",
          supportsLicense: true,
          description: "面向私有及预标准 OFDM 信号（如 6GR、5G NR、WLAN、DAB、DVB-T/H、ISDB-T 等）的灵活子载波/导频配置与解调分析。",
          englishDescription: "Proprietary and pre-standard OFDM modulation analysis (6GR, 5G NR, WLAN, DAB, DVB-T/H, ISDB-T)."
        },
        {
          id: "89600_VSA-89601PSMC",
          code: "89601PSMC",
          name: "PowerSuite 功率套件测量 (FFT SEM & ACP)",
          englishName: "PowerSuite Measurement (SEM & ACP)",
          category: "General Purpose",
          priceEstimate: "+$2,600",
          supportsLicense: true,
          description: "支持基于 FFT 模式的频谱发射模板 (SEM) 与邻道功率比 (ACP) 测量，支持多频段窄中频分段采集。",
          englishDescription: "FFT-based Spectrum Emission Mask (SEM) and Adjacent Channel Power (ACP) with multi-region narrow-IF acquisition."
        },
        {
          id: "89600_VSA-89601EVMC",
          code: "89601EVMC",
          name: "ccEVM 互相关与 IQ-NC 噪声抵消 EVM 增强",
          englishName: "EVM Improvement with ccEVM and IQ-NC",
          category: "EVM Enhancement",
          priceEstimate: "+$5,500",
          supportsLicense: true,
          description: "利用双接收机互相关 (ccEVM) 与 IQ 噪声校正 (IQ-NC) 消除仪表本底噪声，显著提升 5G NR、WLAN、Custom OFDM、FlexFrame 及 DVB-S2/S2X 的极限 EVM 精度。",
          englishDescription: "Cross-Correlated EVM (ccEVM) & IQ Noise Correction (IQ-NC) for ultra-low EVM on 5G NR, WLAN, Custom OFDM, FlexFrame, DVB-S2/S2X."
        },
        {
          id: "89600_VSA-89601CC1C",
          code: "89601CC1C",
          name: "相位相干多通道扩展 — 最高 8 端口 (Phase Coherent up to 8-Port)",
          englishName: "Phase Coherent Channel Count Expander up to 8-Port",
          category: "Multi-Channel",
          priceEstimate: "+$4,900",
          supportsLicense: true,
          description: "通过顺序采集架构实现最高 8 端口相位相干多通道矢量分析。",
          englishDescription: "Phase-coherent channel count expander up to 8 ports with sequential acquisition."
        },
        {
          id: "89600_VSA-89601CC2C",
          code: "89601CC2C",
          name: "相位相干多通道扩展 — 最高 64 端口 (Phase Coherent up to 64-Port)",
          englishName: "Phase Coherent Channel Count Expander up to 64-Port",
          category: "Multi-Channel",
          priceEstimate: "+$9,800",
          supportsLicense: true,
          description: "面向大规模相控阵与 Massive MIMO 的最高 64 端口相位相干顺序采集扩展。",
          englishDescription: "Phase-coherent channel count expander up to 64 ports with sequential acquisition."
        },
        {
          id: "89600_VSA-89601CSDC",
          code: "89601CSDC",
          name: "激励响应与信道探测分析 (Stimulus Response / Channel Sounding)",
          englishName: "Stimulus Response & Channel Sounding Analysis",
          category: "General Purpose",
          priceEstimate: "+$4,500",
          supportsLicense: true,
          description: "使用编码参考波形进行宽带信道探测及高级元器件统计特性/平衡与非平衡响应/无触发模式测试。",
          englishDescription: "Coded channel sounding and advanced component test (statistical mode, balanced/unbalanced/IQ responses, triggerless mode)."
        },
        {
          id: "89600_VSA-89601101C",
          code: "89601101C",
          name: "直接数据流连接与 DIFI 协议支持 (Direct Data Connectivity)",
          englishName: "Direct Data Connectivity (DIFI Compatible)",
          category: "Connectivity",
          priceEstimate: "+$3,900",
          supportsLicense: true,
          description: "允许用户将自定义数字 I/Q 数据流或符合 DIFI 标准的数字中频流直接输入 89600 VSA 进行实时解调。",
          englishDescription: "Accepts custom user data input streams and DIFI-compatible digital IF streams directly into 89600 VSA."
        },
        {
          id: "89600_VSA-89601301C",
          code: "89601301C",
          name: "多厂商第三方硬件连接 (Multi-Vendor Hardware Connectivity)",
          englishName: "Multi-Vendor Hardware Connectivity",
          category: "Connectivity",
          priceEstimate: "+$4,200",
          supportsLicense: true,
          description: "支持连接第三方非 Keysight 测试测量硬件至 89600 VSA 进行统一调制分析。",
          englishDescription: "Connect multi-vendor third-party hardware to 89600 VSA for modulation analysis."
        }
      ]
    },
    {
      id: "step3",
      stepNumber: 3,
      title: "蜂窝通信 (6G / 5G NR / LTE / 3G) 与无线连接 (Wi-Fi 7 / IoT / BT)",
      englishTitle: "Cellular (6G / 5G NR / LTE / 3G) & Wireless Connectivity (Wi-Fi 7 / IoT / BT)",
      subtitle: "全面覆盖 6G Radio (6GR)、5G NR/5G-Advanced、O-RAN ULPI、LTE FDD/TDD、Wi-Fi 7 (802.11be)、UWB、NB-IoT 与蓝牙解调",
      englishSubtitle: "6G Radio (6GR), 5G NR/5G-Adv, O-RAN ULPI, LTE FDD/TDD, 3G, WLAN 802.11a–be (Wi-Fi 7), IoT/UWB, and Bluetooth.",
      type: "multiple",
      options: [
        {
          id: "89600_VSA-89601B6GC",
          code: "89601B6GC",
          name: "6G 无线电调制分析 (6G Radio / 6GR Modulation Analysis)",
          englishName: "6G Radio (6GR) Modulation Analysis",
          category: "Cellular",
          priceEstimate: "+$7,500",
          supportsLicense: true,
          description: "面向前沿 6G 候选波形与 6G Radio (6GR) 标准研究的物理层解调与 EVM 分析选件。",
          englishDescription: "6G Radio (6GR) modulation analysis for next-generation 6G research."
        },
        {
          id: "89600_VSA-89601BHNC",
          code: "89601BHNC",
          name: "5G NR / 5G-Advanced 调制分析 (5G NR / 5G-Adv)",
          englishName: "5G NR / 5G-Advanced Modulation Analysis",
          category: "Cellular",
          priceEstimate: "+$6,900",
          supportsLicense: true,
          description: "完整支持 3GPP 5G NR、5G-Advanced (Rel-17/18/19) 及 Pre-5G 上下行物理层深度解调、星座图、EVM 与 MIMO 层分析。",
          englishDescription: "Comprehensive 5G NR, 5G-Advanced, and Pre-5G physical-layer modulation analysis."
        },
        {
          id: "89600_VSA-89601ULPC",
          code: "89601ULPC",
          name: "O-RAN 5G NR 上行性能增强测量 (ULPI - 需 89601BHNC)",
          englishName: "O-RAN ULPI Measurement for 5G NR",
          category: "Cellular",
          priceEstimate: "+$3,800",
          requires: ["89600_VSA-89601BHNC"],
          supportsLicense: true,
          description: "支持面向 Massive MIMO 的 O-RAN 上行性能增强 (ULPI) 专项解调验证（需选配 89601BHNC）。",
          englishDescription: "Supports O-RAN Uplink Performance Improvement (ULPI) for Massive MIMO. Requires 89601BHNC."
        },
        {
          id: "89600_VSA-89601BHGC",
          code: "89601BHGC",
          name: "LTE / LTE-Advanced FDD 调制分析",
          englishName: "LTE / LTE-A FDD Modulation Analysis",
          category: "Cellular",
          priceEstimate: "+$4,500",
          supportsLicense: true,
          description: "LTE 与 LTE-Advanced FDD 物理层调制质量、载波聚合与 MIMO 解调分析。",
          englishDescription: "LTE and LTE-Advanced FDD modulation analysis."
        },
        {
          id: "89600_VSA-89601BHHC",
          code: "89601BHHC",
          name: "LTE / LTE-Advanced TDD 调制分析",
          englishName: "LTE / LTE-A TDD Modulation Analysis",
          category: "Cellular",
          priceEstimate: "+$4,500",
          supportsLicense: true,
          description: "LTE 与 LTE-Advanced TDD 上下行子帧与特殊时隙物理层深度解调。",
          englishDescription: "LTE and LTE-Advanced TDD modulation analysis."
        },
        {
          id: "89600_VSA-89601B7NC",
          code: "89601B7NC",
          name: "3G 蜂窝调制分析套装 (W-CDMA / HSPA+ / cdma2000 / EV-DO / TD-SCDMA)",
          englishName: "3G Modulation Analysis Bundle",
          category: "Cellular",
          priceEstimate: "+$3,600",
          supportsLicense: true,
          description: "一次包含 W-CDMA/HSPA+、TD-SCDMA/HSPA、cdma2000、1xEV-DO 与 1xEV-DV 全套 3G 调制分析。",
          englishDescription: "All-in-one 3G bundle: W-CDMA/HSPA+, TD-SCDMA/HSPA, cdma2000, 1xEV-DO, and 1xEV-DV."
        },
        {
          id: "89600_VSA-89601BHXC",
          code: "89601BHXC",
          name: "高吞吐量 WLAN 调制分析 (Wi-Fi 4/5/6/6E/7: 802.11n/ac/ax/be)",
          englishName: "High Throughput WLAN Modulation Analysis (802.11n/ac/ax/be)",
          category: "Wireless Connectivity",
          priceEstimate: "+$6,200",
          supportsLicense: true,
          description: "支持高达 320 MHz 带宽与 4096-QAM 的 Wi-Fi 7 (802.11be) 以及 802.11ax/ac/n MIMO 深度解调与 EVM 诊断。",
          englishDescription: "WLAN 802.11n/ac/ax/be (Wi-Fi 7 up to 320 MHz & 4096-QAM) modulation analysis."
        },
        {
          id: "89600_VSA-89601B7RC",
          code: "89601B7RC",
          name: "传统无线连接调制分析 (WLAN 802.11a/b/g/j/p & WiMAX)",
          englishName: "Wireless Connectivity Modulation Analysis (802.11a/b/g/j/p & WiMAX)",
          category: "Wireless Connectivity",
          priceEstimate: "+$3,900",
          supportsLicense: true,
          description: "覆盖传统 WLAN 802.11a/b/g/j/p（含车联网 DSRC）及 WiMAX 调制分析。",
          englishDescription: "WLAN 802.11a/b/g/j/p and WiMAX modulation analysis."
        },
        {
          id: "89600_VSA-89601BHTC",
          code: "89601BHTC",
          name: "物联网与超宽带调制分析 (NB-IoT / RFID / IEEE 802.15.4/4z HRP UWB)",
          englishName: "IoT Modulation Analysis (NB-IoT, RFID, HRP UWB)",
          category: "Wireless Connectivity",
          priceEstimate: "+$4,600",
          supportsLicense: true,
          description: "涵盖蜂窝 NB-IoT、RFID 以及 IEEE 802.15.4/4z HRP UWB 超宽带脉冲波形与测距分析。",
          englishDescription: "NB-IoT, RFID, and IEEE 802.15.4/4z HRP UWB modulation analysis."
        },
        {
          id: "89600_VSA-89601BLTC",
          code: "89601BLTC",
          name: "蓝牙调制分析 (Bluetooth BR / EDR / BLE)",
          englishName: "Bluetooth Modulation Analysis",
          category: "Wireless Connectivity",
          priceEstimate: "+$3,400",
          supportsLicense: true,
          description: "专门针对蓝牙经典与低功耗 (BLE) 信号的调制特性、频偏与数据包解调分析。",
          englishDescription: "Dedicated Bluetooth modulation analysis."
        }
      ]
    },
    {
      id: "step4",
      stepNumber: 4,
      title: "雷达、电子战、卫星通信 (DVB-S2X) 与有线宽带 (DOCSIS) 选件",
      englishTitle: "Radar, Electronic Warfare, Satellite (DVB-S2X) & Cable (DOCSIS)",
      subtitle: "脉冲雷达、电子战 (ITAR)、FMCW 车载雷达、DVB-S2/S2X 卫星通信解调与生成、DOCSIS 3.1/4.0",
      englishSubtitle: "Pulse radar, EW radar (ITAR), FMCW automotive radar, DVB-S2/S2X satcom analysis/generation, and DOCSIS 3.1/4.0.",
      type: "multiple",
      options: [
        {
          id: "89600_VSA-89601BHQC",
          code: "89601BHQC",
          name: "脉冲雷达信号分析 (Pulse Analysis)",
          englishName: "Pulse Analysis (Radar / Chirp / Hopping)",
          category: "Radar",
          priceEstimate: "+$6,500",
          supportsLicense: true,
          description: "脉冲调制雷达信号分析，全面测量脉宽、PRI、占空比、线性调频 (FM Linear Chirp) 与跳频信号特性。",
          englishDescription: "Pulsed radar, FM linear chirp, and frequency-hopping signal analysis."
        },
        {
          id: "89600_VSA-89601ITQC",
          code: "89601ITQC",
          name: "电子战专用雷达脉冲分析 (Radar Pulse Analysis for EW - ITAR)",
          englishName: "Radar Pulse Analysis for Electronic Warfare (ITAR)",
          category: "Radar",
          priceEstimate: "+$8,500",
          supportsLicense: true,
          description: "面向电子战 (EW) 的高级脉冲、线性调频与跳频调制分析（受 ITAR 出口管制法规约束）。",
          englishDescription: "Advanced EW pulse, FM linear, and frequency hopping analysis. Subject to ITAR export regulations."
        },
        {
          id: "89600_VSA-89601BHPC",
          code: "89601BHPC",
          name: "FMCW 调频连续波雷达分析 (FMCW Radar / 车载雷达)",
          englishName: "FMCW Radar Analysis (Multi-Chirp / Automotive Radar)",
          category: "Radar",
          priceEstimate: "+$5,800",
          supportsLicense: true,
          description: "专为多 Chirp 线性调频连续波与 77/79 GHz 车载毫米波雷达设计的线性度与相位误差分析选件。",
          englishDescription: "Multi-chirp linear FM modulated signals and automotive radar analysis."
        },
        {
          id: "89600_VSA-89601DVBC",
          code: "89601DVBC",
          name: "卫星通信调制分析 (DVB-S2 / DVB-S2X Super-Frame)",
          englishName: "Satellite Communication (DVB-S2 / S2X Modulation Analysis)",
          category: "Satellite",
          priceEstimate: "+$5,600",
          supportsLicense: true,
          description: "支持 DVB-S2 与 DVB-S2X 卫星通信解调，完整支持 Format 5/6/7 超级帧 (Super-Frame) 分析。",
          englishDescription: "DVB-S2/S2X modulation analysis including DVB-S2X Super-Frame Format 5/6/7 support."
        },
        {
          id: "89600_VSA-89602DVBC",
          code: "89602DVBC",
          name: "DVB 卫星通信波形生成 (DVB-S2/S2X/RCS2 - 需 89601DVBC)",
          englishName: "DVB SatComm Waveform Generation",
          category: "Satellite",
          priceEstimate: "+$3,200",
          requires: ["89600_VSA-89601DVBC"],
          supportsLicense: true,
          description: "生成带预失真与 AWGN 的 DVB-S2/S2X 或 DVB-RCS2 理想卫星波形并下载至信号源或 VSA 回放（需 89601DVBC）。",
          englishDescription: "Generates DVB-S2/S2X/RCS2 waveforms with predistortion/AWGN for VSA playback or SG download. Requires 89601DVBC."
        },
        {
          id: "89600_VSA-89601BHMC",
          code: "89601BHMC",
          name: "DOCSIS 3.1 / 4.0 有线宽带调制分析",
          englishName: "DOCSIS 3.1 / 4.0 Modulation Analysis",
          category: "Cable",
          priceEstimate: "+$4,900",
          supportsLicense: true,
          description: "全面支持 DOCSIS 3.1 与 DOCSIS 4.0 上下行 OFDM/OFDMA 调制分析。",
          englishDescription: "DOCSIS 3.1 and 4.0 downstream and upstream modulation analysis."
        }
      ]
    },
    {
      id: "step5",
      stepNumber: 5,
      title: "🔥 89600 VSA 订阅套装促销 (Subscription Bundles - 最高省 30%)",
      englishTitle: "89600 VSA Subscription Bundles Promotion (Save up to 30%)",
      subtitle: "依据 3121-1120.EN 限时促销（截止 2027-05-31）：Pick-2 省 20%、Pick-3 省 25%、Pick-5 省 30%！89601C–89604C 预定义套装已内置 89601202C，无需重复订购核心",
      englishSubtitle: "Promo valid through May 31, 2027 (3121-1120.EN): Save 20% (Pick-2), 25% (Pick-3), 30% (Pick-5). Packages 89601C–89604C already include 89601202C.",
      type: "multiple",
      options: [
        {
          id: "89600_VSA-89601C",
          code: "89601C",
          name: "自定义调制预定义套装 (含 89601202C + AYAC + BHFC + PSMC + EVMC)",
          englishName: "Custom Modulation Package (Includes 89601202C + 4 Apps)",
          category: "VSA Promo Bundle",
          priceEstimate: "Promo Bundle (Save up to 30%)",
          supportsLicense: true,
          description: "一站式通用/自定义调制订阅包：内置 89601202C 标准核心 + 89601AYAC 数字调制 + 89601BHFC 自定义 OFDM + 89601PSMC PowerSuite + 89601EVMC ccEVM/IQ-NC。",
          englishDescription: "Includes 89601202C Standard Core + 89601AYAC + 89601BHFC + 89601PSMC + 89601EVMC. Do not order 89601202C separately."
        },
        {
          id: "89600_VSA-89602C",
          code: "89602C",
          name: "脉冲与雷达预定义套装 (含 89601202C + BHQC 脉冲 + BHPC FMCW)",
          englishName: "Pulse Analysis Package (Includes 89601202C + BHQC + BHPC)",
          category: "VSA Promo Bundle",
          priceEstimate: "Promo Bundle (Save up to 30%)",
          supportsLicense: true,
          description: "雷达与电子战专用订阅包：内置 89601202C 标准核心 + 89601BHQC 脉冲雷达分析 + 89601BHPC FMCW 雷达分析。",
          englishDescription: "Includes 89601202C Standard Core + 89601BHQC Pulse Analysis + 89601BHPC FMCW Analysis."
        },
        {
          id: "89600_VSA-89603C",
          code: "89603C",
          name: "无线连接预定义套装 (含 89601202C + B7RC + BHXC Wi-Fi 7 + PSMC + EVMC)",
          englishName: "Wireless Package (Includes 89601202C + B7RC + BHXC + PSMC + EVMC)",
          category: "VSA Promo Bundle",
          priceEstimate: "Promo Bundle (Save up to 30%)",
          supportsLicense: true,
          description: "Wi-Fi 7 与无线连接研发订阅包：内置 89601202C 标准核心 + 89601B7RC + 89601BHXC (802.11n/ac/ax/be) + 89601PSMC + 89601EVMC。",
          englishDescription: "Includes 89601202C Standard Core + 89601B7RC + 89601BHXC (Wi-Fi 7) + 89601PSMC + 89601EVMC."
        },
        {
          id: "89600_VSA-89604C",
          code: "89604C",
          name: "蜂窝通信全能预定义套装 (含 89601202C + 5G NR + LTE FDD/TDD + 3G + PSMC + EVMC)",
          englishName: "Cellular Package (Includes 89601202C + 5G NR + LTE + 3G + PSMC + EVMC)",
          category: "VSA Promo Bundle",
          priceEstimate: "Promo Bundle (Save up to 30%)",
          supportsLicense: true,
          description: "蜂窝通信全制式订阅包：内置 89601202C 标准核心 + 89601BHNC (5G NR/5G-Adv) + 89601BHGC/BHHC (LTE FDD/TDD) + 89601B7NC (3G) + 89601PSMC + 89601EVMC。",
          englishDescription: "Includes 89601202C Standard Core + 89601B7NC (3G) + 89601BHHC/BHGC (LTE) + 89601BHNC (5G NR) + 89601PSMC + 89601EVMC."
        },
        {
          id: "89600_VSA-89601BAXC",
          code: "89601BAXC",
          name: "89600 VSA 自由任选 2/3/5 项动态订阅套装 (Dynamic Bundle)",
          englishName: "Pick Any 2 / 3 / 5 89600 VSA Dynamic Subscription Bundle",
          category: "VSA Dynamic Bundle",
          priceEstimate: "Save 20% / 25% / 30%",
          supportsLicense: true,
          description: "从 29 项 89600 VSA 全系授权（含 200C–203C 核心及全部解调选件）中自由挑选 2、3 或 5 项打包订阅，限时立省 20% / 25% / 30%。",
          englishDescription: "Pick any 2 (20% off), 3 (25% off), or 5 (30% off) licenses from the full 89600 VSA portfolio."
        },
        {
          id: "89600_VSA-N7689BA5C",
          code: "N7689BA5C",
          name: "Beyond 5G & 6G 联合科研套装 (Signal Studio + 89600 VSA)",
          englishName: "Beyond 5G and 6G Signal Studio + 89600 VSA Bundle",
          category: "Cross-Platform Bundle",
          priceEstimate: "6G Research Bundle",
          supportsLicense: true,
          description: "面向 6G 前沿科研的发+收全链路套装：包含 Signal Studio 6 项生成授权 (N7608/31/37/18) + 89600 VSA 5 项分析授权 (89601200C + AYAC + BHFC + BHNC + PSMC)。",
          englishDescription: "Combined 6G generation + analysis bundle: 6 Signal Studio licenses + 5 89600 VSA licenses (89601200C, AYAC, BHFC, BHNC, PSMC)."
        },
        {
          id: "89600_VSA-N7689EAZC",
          code: "N7689EAZC",
          name: "Signal Studio 波形回放 + 89600 VSA 任选 3/5 项联合动态套装",
          englishName: "Pick Any 3 or 5 Signal Studio Waveform Playback + 89600 VSA Bundle",
          category: "Cross-Platform Bundle",
          priceEstimate: "Save 25% / 30%",
          supportsLicense: true,
          description: "跨信号源回放与 VSA 分析自由混搭：从 N7689EAXC 波形回放库与 89601BAXC VSA 库中任选 3 或 5 项组合订阅。",
          englishDescription: "Mix and match any 3 or 5 licenses across Signal Studio Waveform Playback (N7689EAXC) and 89600 VSA (89601BAXC)."
        },
        {
          id: "89600_VSA-N7689PAZC",
          code: "N7689PAZC",
          name: "Signal Studio PC/嵌入式应用 + 89600 VSA 任选 3/5 项联合动态套装",
          englishName: "Pick Any 3 or 5 Signal Studio PC App + 89600 VSA Bundle",
          category: "Cross-Platform Bundle",
          priceEstimate: "Save 25% / 30%",
          supportsLicense: true,
          description: "跨 Signal Studio PC/嵌入式信号生成 (N7689PAXC) 与 89600 VSA (89601BAXC) 任选 3 或 5 项打包订阅。",
          englishDescription: "Mix and match any 3 or 5 licenses across Signal Studio PC/Embedded (N7689PAXC) and 89600 VSA (89601BAXC)."
        }
      ]
    },
    {
      id: "step6",
      stepNumber: 6,
      title: "关联促销：Signal Studio 信号生成 & X-Apps 订阅套装 (3121-1120.EN)",
      englishTitle: "Related Promo: Signal Studio & X-Series Apps Subscription Bundles",
      subtitle: "同份促销指南中的 Signal Studio 信号生成套装与 X-Series 分析仪测量应用 (X-Apps) 优惠订阅包，支持 6/12/24/36 个月订阅期",
      englishSubtitle: "Signal Studio and X-Series Measurement Apps (X-Apps) promotional bundles from 3121-1120.EN (6/12/24/36-month terms).",
      type: "multiple",
      options: [
        {
          id: "89600_VSA-N7689EM1C",
          code: "N7689EM1C",
          name: "Signal Studio 5G & 4G 波形回放套装 (LTE FDD/TDD + 5G NR)",
          englishName: "Signal Studio 5G & 4G Waveform Playback Bundle",
          category: "Signal Studio Bundle",
          priceEstimate: "Promo Bundle",
          supportsLicense: true,
          description: "包含 N7624EMBC (LTE FDD)、N7625EMBC (LTE TDD) 与 N7631EMBC (5G NR/5G-Adv) 波形回放授权。",
          englishDescription: "Includes N7624EMBC (LTE FDD), N7625EMBC (LTE TDD), and N7631EMBC (5G NR/5G-Adv)."
        },
        {
          id: "89600_VSA-N7689EM2C",
          code: "N7689EM2C",
          name: "Signal Studio 无线连接波形回放套装 (WLAN + BT + IoT + DFS)",
          englishName: "Signal Studio Wireless Connectivity Waveform Playback Bundle",
          category: "Signal Studio Bundle",
          priceEstimate: "Promo Bundle",
          supportsLicense: true,
          description: "包含 N7606EMBC (Bluetooth)、N7607EMBC (DFS Radar)、N7610EMBC (IoT) 与 N7617EMBC (WLAN 802.11)。",
          englishDescription: "Includes N7606EMBC (BT), N7607EMBC (DFS), N7610EMBC (IoT), and N7617EMBC (WLAN 802.11)."
        },
        {
          id: "89600_VSA-N7689EM5C",
          code: "N7689EM5C",
          name: "Signal Studio C-V2X 车联网波形回放套装 (GNSS + LTE + NR V2X)",
          englishName: "Signal Studio C-V2X Waveform Playback Bundle",
          category: "Signal Studio Bundle",
          priceEstimate: "Promo Bundle",
          supportsLicense: true,
          description: "包含 N7609EMBC (GNSS)、N7626EMBC (LTE-V2X) 与 N7632EMBC (NR V2X)。",
          englishDescription: "Includes N7609EMBC (GNSS), N7626EMBC (LTE), and N7632EMBC (NR V2X)."
        },
        {
          id: "89600_VSA-N7689ORNC",
          code: "N7689ORNC",
          name: "O-RAN Studio 开放无线接入网订阅套装",
          englishName: "O-RAN Studio Subscription Bundle",
          category: "Signal Studio Bundle",
          priceEstimate: "Promo Bundle",
          supportsLicense: true,
          description: "包含 N7624ORNC (LTE FDD)、N7625ORNC (LTE TDD) 与 N7631ORNC (5G NR/5G-Adv) O-RAN Studio 授权。",
          englishDescription: "Includes N7624ORNC, N7625ORNC, and N7631ORNC O-RAN Studio licenses."
        },
        {
          id: "89600_VSA-N7689EAXC",
          code: "N7689EAXC / PAXC",
          name: "Signal Studio 自由任选 3/5 项动态订阅套装 (回放 / PC 嵌入式)",
          englishName: "Pick Any 3 or 5 Signal Studio Dynamic Bundle (EAXC / PAXC)",
          category: "Signal Studio Bundle",
          priceEstimate: "Save 25% / 30%",
          supportsLicense: true,
          description: "从全系 Signal Studio 波形回放 (N7689EAXC) 或 M9484C/N5186A 嵌入式应用 (N7689PAXC) 任选 3 或 5 项打包订阅。",
          englishDescription: "Pick any 3 or 5 Signal Studio licenses (N7689EAXC waveform playback or N7689PAXC embedded/PC apps)."
        },
        {
          id: "89600_VSA-N9089B01E",
          code: "N9089B01E",
          name: "X-Apps 5G & 4G 测量应用套装 (5G NR + LTE FDD/TDD + NB-IoT)",
          englishName: "X-Series Apps 5G & 4G Measurement Bundle",
          category: "X-Apps Bundle",
          priceEstimate: "Promo Bundle",
          supportsLicense: true,
          description: "包含 N9080EM0E (LTE FDD)、N9080EM3E (NB-IoT/eMTC)、N9082EM0E (LTE TDD) 与 N9085EM0E (5G NR/5G-Adv)。",
          englishDescription: "Includes N9080EM0E, N9080EM3E, N9082EM0E, and N9085EM0E."
        },
        {
          id: "89600_VSA-N9089B02E",
          code: "N9089B02E",
          name: "X-Apps 无线连接测量应用套装 (WLAN a–be Wi-Fi 7 + BT + IoT)",
          englishName: "X-Series Apps Wireless Connectivity Bundle",
          category: "X-Apps Bundle",
          priceEstimate: "Promo Bundle",
          supportsLicense: true,
          description: "包含 N9077EM0E/EM1E/EM2E (全制式 WLAN 至 802.11be Wi-Fi 7)、N9081EM0E (Bluetooth) 与 N9084EM0E (短距/IoT)。",
          englishDescription: "Includes N9077EM0E/EM1E/EM2E (WLAN through 802.11be), N9081EM0E (BT), and N9084EM0E (IoT)."
        },
        {
          id: "89600_VSA-N9089B03E",
          code: "N9089B03E",
          name: "X-Apps 通用射频分析套装 (VMA + Custom OFDM + 相噪 + 噪系 + 模拟解调)",
          englishName: "X-Series Apps General Purpose Bundle",
          category: "X-Apps Bundle",
          priceEstimate: "Promo Bundle",
          supportsLicense: true,
          description: "包含 N9054EM0E/EM1E (VMA 数字解调/Custom OFDM)、N9063EM0E (模拟解调)、N9068EM0E (相位噪声) 与 N9069EM0E (噪声系数)。",
          englishDescription: "Includes N9054EM0E, N9054EM1E, N9063EM0E, N9068EM0E, and N9069EM0E."
        },
        {
          id: "89600_VSA-N9089BAXE",
          code: "N9089BAXE",
          name: "X-Apps 自由任选 3/5 项动态订阅套装 (支持 N/E 系列)",
          englishName: "Pick Any 3 or 5 X-Series Measurement Apps Dynamic Bundle",
          category: "X-Apps Bundle",
          priceEstimate: "Save 25% / 30%",
          supportsLicense: true,
          description: "从 30+ 项 X-Series 测量应用（MXA/EXA 可选 E 型号，PXA/UXA 可选 N 型号）中自由任选 3 或 5 项打包订阅。",
          englishDescription: "Pick any 3 or 5 X-Series measurement app licenses (N-models or lower-cost E-models)."
        }
      ]
    },
    {
      id: "step7",
      stepNumber: 7,
      title: "核心升级、软件授权模式与 KeysightCare 软件支持服务",
      englishTitle: "Core Upgrades, License Ordering Models & KeysightCare Support",
      subtitle: "确认永久/订阅订货代码 (SW1000-LIC-01 / SW1000-SUB-01)、Standard→Advanced 核心升级 (89601201U) 及软件更新支持订阅",
      englishSubtitle: "Confirm Perpetual/Subscription ordering codes (SW1000-LIC-01/SUB-01), 89601201U tier upgrade, and KeysightCare support.",
      type: "multiple",
      options: [
        {
          id: "89600_VSA-SW1000-SUP-STD",
          code: "SW1000-SUP-01 (12M)",
          name: "初始 12 个月 KeysightCare 软件支持与版本更新 (新购核心必含)",
          englishName: "Initial 12-Month KeysightCare Software Support Subscription (Included)",
          category: "Support",
          priceEstimate: "Standard",
          isStandard: true,
          description: "新购 89601201C/202C/203C 核心授权必须包含 12 个月软件支持订阅，享受最新版 89600 VSA 免费升级与原厂技术支持；订阅型授权 (SW1000-SUB-01) 已自动包含全周期支持。",
          englishDescription: "Initial 12-month KeysightCare support subscription included with new core purchase (subscription licenses include support for full term)."
        },
        {
          id: "89600_VSA-89601201U",
          code: "89601201U",
          name: "Standard 标准版升级至 Advanced 旗舰版核心升级包",
          englishName: "Upgrade 89601202C (Standard) to Advanced Tier (No Limits)",
          category: "Upgrade",
          priceEstimate: "+$5,500",
          description: "将已购 89601202C (≤55 GHz / ≤2.16 GHz / 4 通道) 升级为无频率与带宽限制、最高 64 通道与 512 并发实例的 Advanced 旗舰能力。",
          englishDescription: "Upgrades 89601202C Standard tier to full Advanced tier with no frequency/BW limits, up to 64 channels and 512 instances."
        },
        {
          id: "89600_VSA-SW1000-LIC-01",
          code: "SW1000-LIC-01 + SUP-01",
          name: "永久授权订购方案 (Node-locked / Transportable / USB / Floating)",
          englishName: "Perpetual License Model (SW1000-LIC-01 + SW1000-SUP-01)",
          category: "Licensing",
          priceEstimate: "Perpetual Model",
          description: "永久授权方案，可选单机绑定、可迁移、USB 硬件加密狗、或网络浮动（单站点 1 英里 / 单区域 / 全球），支持 3/6/12/24/36/60 个月支持续费。",
          englishDescription: "Perpetual license ordering model (Node-locked, Transportable, USB Portable, or Floating Single-Site/Region/Worldwide)."
        },
        {
          id: "89600_VSA-SW1000-SUB-01",
          code: "SW1000-SUB-01",
          name: "灵活订阅授权方案 (6 / 12 / 24 / 36 个月，内含全程 KeysightCare)",
          englishName: "Subscription License Model (6 / 12 / 24 / 36 Months, Support Included)",
          category: "Licensing",
          priceEstimate: "Subscription Model",
          description: "低前期投入的订阅授权模式，覆盖 6–36 个月灵活周期，全程自动包含最新版本升级与原厂技术支持，可随时按项目弹性增减。",
          englishDescription: "Time-based subscription (6/12/24/36 months) with lower upfront cost and full KeysightCare support included."
        }
      ]
    }
  ]
};
