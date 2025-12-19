import { WellData } from './types';

export const MOCK_WELL_DATA: WellData = {
  metadata: {
    id: 'W-2023-X99',
    name: 'Viking-North-1X',
    operator: 'Nordic Energy Corp',
    field: 'Odin Block 44/2',
    basin: 'North Sea Central Graben',
    basinType: 'Rift Basin',
    spudDate: '2023-04-12',
    completionDate: '2023-06-15',
    td: 14500,
    waterDepth: 380,
    status: 'Completed',
    targetFormation: 'Fulmar Sandstone',
  },
  petroleumSystem: {
    sourceRock: 'Kimmeridge Clay',
    reservoir: 'Fulmar Formation (Jurassic)',
    seal: 'Cromer Knoll Group',
    shows: ['Gas peaks at 12,400ft', 'Oil stain on cuttings 13,100ft-13,250ft'],
  },
  drillingCurve: [
    { day: 1, depth: 380, phase: 'Riser' },
    { day: 5, depth: 2500, phase: 'Surface' },
    { day: 12, depth: 6000, phase: 'Intermediate' },
    { day: 25, depth: 10500, phase: 'Production' },
    { day: 35, depth: 12500, phase: 'Reservoir' },
    { day: 42, depth: 14500, phase: 'TD' },
  ],
  dailyLogs: [
    { date: '2023-05-20', depthStart: 12400, depthEnd: 12650, activity: 'Drilling', remarks: 'Encountered high pressure zone. Increased mud weight to 14.5 ppg.', npt: 2 },
    { date: '2023-05-21', depthStart: 12650, depthEnd: 12900, activity: 'Drilling', remarks: 'Steady drilling. Connection gas 15%.', npt: 0 },
    { date: '2023-05-22', depthStart: 12900, depthEnd: 12900, activity: 'Circulating', remarks: 'Circulating bottoms up due to ballooning.', npt: 4 },
    { date: '2023-05-23', depthStart: 12900, depthEnd: 13400, activity: 'Drilling', remarks: 'Drilling ahead. Good ROP (80 ft/hr).', npt: 0 },
    { date: '2023-05-24', depthStart: 13400, depthEnd: 13800, activity: 'Drilling', remarks: 'Hard stringer encountered at 13650.', npt: 1 },
    { date: '2023-05-25', depthStart: 13800, depthEnd: 14500, activity: 'Drilling', remarks: 'Reached TD at 14500ft.', npt: 0 },
    { date: '2023-05-26', depthStart: 14500, depthEnd: 14500, activity: 'Wiper Trip', remarks: 'Conditioning hole for logging.', npt: 0 },
  ],
  loggingRuns: [
    { runNumber: 1, date: '2023-04-20', intervalTop: 380, intervalBottom: 2500, tools: ['GR', 'RES'], vendor: 'Schlumberger' },
    { runNumber: 2, date: '2023-05-05', intervalTop: 2500, intervalBottom: 6000, tools: ['GR', 'RES', 'SONIC'], vendor: 'Schlumberger' },
    { runNumber: 3, date: '2023-05-28', intervalTop: 10500, intervalBottom: 14500, tools: ['GR', 'RES', 'DEN-NEU', 'FMI', 'MDT'], vendor: 'Schlumberger' },
  ]
};
