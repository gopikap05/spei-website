// src/data/productData.js
// Product images now come from Unsplash (free to use under the Unsplash License),
// except where marked LOCAL: those keep your own photos.

// Local photos (kept where no good matching stock photo exists)
import wash1 from "../assets/machines/Washing machine.jpg";
import wash2 from "../assets/machines/Washing machine1.jpg";
import pipe1 from "../assets/machines/Pipe Line fabrication.jpg";

// Builds an Unsplash image URL from a photo id.
const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const CARD = 900;
const SINGLE = 1600;

// Shown in every product's Specifications section.
// Specs below are indicative only and may not be fully accurate.
export const SPECS_DISCLAIMER =
  "Specifications shown are indicative and may not be fully accurate or up to date. Please contact us to get a clear overview of all specifications for your application.";

const productData = [
  {
    id: "endurance-machine",
    title: "Life cycle testing machine",
    description:
      "Our fabricated Life Cycle Endurance Machines are engineered to perform continuous cyclic testing on mechanical, automotive, industrial, and consumer product components. The systems are designed with robust structures, precision control mechanisms, and automated monitoring.",
    cardImage: img("1780034766228-3fd70d9463c3", CARD),
    images: [
      img("1735494033690-c74aa2641fb9", SINGLE),
      img("1581091226825-a6a2a5aee158", SINGLE),
      img("1581093450021-4a7360e9a6b5", SINGLE),
    ],
    features: [
      "Continuous cyclic testing up to millions of cycles",
      "PLC + HMI based automated control system",
      "Real-time data logging & fault detection",
      "Robust structural frame for long-term durability",
      "Custom fixtures for varied component geometries",
    ],
    specs: [
      { label: "Test Frequency", value: "Up to 5 Hz" },
      { label: "Load Capacity", value: "Up to 500 kg" },
      { label: "Control System", value: "PLC + HMI" },
      { label: "Power Supply", value: "440V, 3 Phase" },
      { label: "Cycle Counter", value: "Digital, up to 10 million" },
    ],
    specsNote: SPECS_DISCLAIMER,
    applications: [
      "Automotive Components",
      "Consumer Durables",
      "Mechanical Assemblies",
      "R&D Testing Labs",
    ],
  },
  {
    id: "spm-machines",
    title: "Special Purpose Machines (SPM)",
    description:
      "With over 30 years of experience in industrial machine manufacturing, we specialize in designing and fabricating Special Purpose Machines tailored to specific production requirements.",
    cardImage: img("1535923430552-0ce3cd477cc7", CARD),
    images: [
      img("1776090188130-26c7253ff423", SINGLE),
      img("1565043666747-69f6646db940", SINGLE),
      img("1581092918056-0c4c3acd3789", SINGLE),
    ],
    features: [
      "Fully customized to production line needs",
      "Pneumatic, hydraulic & servo-driven options",
      "High repeatability and precision accuracy",
      "Integrated safety interlocks & guarding",
      "Seamless integration with existing lines",
    ],
    specs: [
      { label: "Drive Type", value: "Pneumatic / Hydraulic / Servo" },
      { label: "Cycle Time", value: "As per application" },
      { label: "Control System", value: "PLC + HMI" },
      { label: "Power Supply", value: "440V, 3 Phase" },
      { label: "Accuracy", value: "±0.05 mm (typical)" },
    ],
    specsNote: SPECS_DISCLAIMER,
    applications: [
      "Automotive Assembly",
      "Electronics Manufacturing",
      "Pharmaceutical Production",
      "General Engineering",
    ],
  },
  {
    id: "washing-machine",
    title: "Industrial Washing Machines",
    description:
      "Our Industrial Washing Machines provide efficient cleaning solutions for industrial components and parts, removing oil, grease, dust, and contaminants.",
    cardImage: wash1,
    images: [wash2, wash1, img("1581578731548-c64695cc6952", SINGLE)],
    features: [
      "Multi-stage spray & immersion cleaning",
      "Heated washing with detergent dosing",
      "SS 304 / SS 316 construction",
      "Hot air drying option available",
      "Low water & power consumption design",
    ],
    specs: [
      { label: "Tank Material", value: "SS 304 / SS 316" },
      { label: "Heating", value: "Electric / Steam" },
      { label: "Load Capacity", value: "Up to 300 kg" },
      { label: "Control System", value: "PLC + HMI" },
      { label: "Power Supply", value: "440V, 3 Phase" },
    ],
    specsNote: SPECS_DISCLAIMER,
    applications: [
      "Auto Component Cleaning",
      "Machined Part Degreasing",
      "Bearing & Fastener Cleaning",
      "Sheet Metal Components",
    ],
  },
  {
    id: "pick-place",
    title: "Pick and Place Machines",
    description:
      "Our Pick and Place Machines are designed for high-speed and accurate material transfer in automated production environments.",
    cardImage: img("1716191299980-a6e8827ba10b", CARD),
    images: [
      img("1655393001768-d946c97d6fd1", SINGLE),
      img("1716191299980-a6e8827ba10b", SINGLE),
      img("1561557949-9d5b1d8b7c4a", SINGLE),
    ],
    features: [
      "High-speed servo-driven pick & place heads",
      "Vision-guided placement (optional)",
      "Multi-axis gantry or robotic arm options",
      "Quick-change end effectors",
      "Minimal vibration for accurate positioning",
    ],
    specs: [
      { label: "Axes", value: "2 / 3 / 4 Axis" },
      { label: "Payload", value: "Up to 20 kg" },
      { label: "Repeatability", value: "±0.02 mm" },
      { label: "Control System", value: "PLC + Servo" },
      { label: "Power Supply", value: "440V, 3 Phase" },
    ],
    specsNote: SPECS_DISCLAIMER,
    applications: [
      "PCB Assembly",
      "Automotive Part Handling",
      "Packaging Lines",
      "Electronics Manufacturing",
    ],
  },
  {
    id: "conveyor",
    title: "Industrial Conveyor Systems",
    description:
      "Customized industrial conveyor systems designed to optimize material flow, reduce manual handling, and improve productivity.",
    cardImage: img("1684695747561-9372850cf165", CARD),
    images: [
      img("1447945702361-458a1d71f318", SINGLE),
      img("1684695747561-9372850cf165", SINGLE),
      img("1586528116311-ad8dd3c8310d", SINGLE),
    ],
    features: [
      "Belt, roller, chain & slat conveyor options",
      "Variable speed drive control",
      "Heavy-duty structural frame",
      "Modular design for easy expansion",
      "Integrated sensors & automation ready",
    ],
    specs: [
      { label: "Conveyor Type", value: "Belt / Roller / Chain / Slat" },
      { label: "Load Capacity", value: "Up to 500 kg/m" },
      { label: "Belt Width", value: "300 – 1200 mm" },
      { label: "Speed", value: "Variable (VFD controlled)" },
      { label: "Power Supply", value: "440V, 3 Phase" },
    ],
    specsNote: SPECS_DISCLAIMER,
    applications: [
      "Warehousing & Logistics",
      "Food Processing",
      "Automotive Assembly",
      "Packaging Industry",
    ],
  },
  {
    id: "assembly-line",
    title: "Assembly Line Systems",
    description:
      "Customized assembly line setups designed to improve production efficiency and workflow in manufacturing environments.",
    cardImage: img("1701328778019-e95dedbf5346", CARD),
    images: [
      img("1700726783633-23c0c6383b00", SINGLE),
      img("1701328778019-e95dedbf5346", SINGLE),
      img("1581091226825-a6a2a5aee158", SINGLE),
    ],
    features: [
      "Custom line layout & cycle balancing",
      "Integrated tooling & fixtures",
      "Manual, semi-auto & fully-auto options",
      "Andon & production monitoring system",
      "Ergonomic workstation design",
    ],
    specs: [
      { label: "Line Type", value: "Manual / Semi / Fully Auto" },
      { label: "Stations", value: "Custom per requirement" },
      { label: "Cycle Time", value: "As per Takt time" },
      { label: "Monitoring", value: "Andon + PLC" },
      { label: "Power Supply", value: "440V, 3 Phase" },
    ],
    specsNote: SPECS_DISCLAIMER,
    applications: [
      "Automotive Assembly",
      "Appliance Manufacturing",
      "Electronics Assembly",
      "General Industrial Assembly",
    ],
  },
  {
    id: "pipeline",
    title: "Pipeline and Heavy Fabrication",
    description:
      "Precision Pipeline and Heavy Fabrication and installation using MS, SS, and alloy steels for industrial applications.",
    cardImage: img("1657950715343-a72c6fe3a27a", CARD),
    images: [
      pipe1,
      img("1657950715343-a72c6fe3a27a", SINGLE),
      img("1581094794329-c8112a89af12", SINGLE),
    ],
    features: [
      "MS, SS & alloy steel fabrication",
      "On-site pipeline installation support",
      "TIG / MIG / ARC welding capabilities",
      "Radiography & pressure testing ready",
      "As-per-drawing precision fabrication",
    ],
    specs: [
      { label: "Material", value: "MS / SS 304 / SS 316 / Alloy" },
      { label: "Pipe Size", value: '1/2" – 24"' },
      { label: "Welding", value: "TIG / MIG / ARC" },
      { label: "Testing", value: "Hydro / DP / RT" },
      { label: "Finish", value: "Pickled / Painted / Galvanized" },
    ],
    specsNote: SPECS_DISCLAIMER,
    applications: [
      "Process Industries",
      "Oil & Gas",
      "Power Plants",
      "Chemical & Pharma Plants",
    ],
  },
];

export default productData;