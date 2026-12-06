export const scenes = [
  { id: 'coffee', name: 'Coffee', code: '01', description: 'A morning ritual' },
  { id: 'commute', name: 'Commute', code: '02', description: 'The daily journey' },
  { id: 'sport', name: 'Sport', code: '03', description: 'Motion in play' },
  { id: 'city', name: 'City', code: '04', description: 'The built world' },
  { id: 'people', name: 'People', code: '05', description: 'Human connection' },
  { id: 'nature', name: 'Nature', code: '06', description: 'Patterns in nature' },
  { id: 'automotive', name: 'Automotive', code: '07', description: 'A familiar road' },
] as const;
export type SceneId = typeof scenes[number]['id'];
export type Universe = { id: string; channel: string; name: string; category: 'Baseline' | 'Mathematics' | 'Physics'; rule: string; original: string; formula?: string; explanation: string; interpretation: string; accent: string; mediaFolder: string; diagram: 'euclidean' | 'manhattan' | 'chebyshev' | 'gravity' | 'light' | 'matter' | 'sphere' };
export const universes: Universe[] = [
  { id:'earth',channel:'00',name:'Earth',category:'Baseline',rule:'Euclidean geometry · normal physics',original:'Baseline reference',formula:'d = √(Δx² + Δy²)',explanation:'Straight-line distance gives a circular unit boundary. Gravity near Earth’s surface is approximately 9.81 m/s².',interpretation:'The Earth image is an AI-generated visual reference, not a documentary photograph or a scientific simulation.',accent:'#b9dda2',mediaFolder:'originals',diagram:'euclidean' },
  { id:'featherworld',channel:'01',name:'Featherworld',category:'Physics',rule:'Gravity ≈ 0.2g',original:'Gravity ≈ 1g',formula:'t = √(2h/g)',explanation:'With one fifth of Earth’s gravitational acceleration, idealized free fall from a fixed height takes √5 times as long. Weight is one fifth as large for the same mass.',interpretation:'Floating droplets and lightweight architecture are artistic interpretations; real motion would also depend on air and material behavior.',accent:'#a9d7ed',mediaFolder:'featherworld',diagram:'gravity' },
  { id:'squareworld',channel:'02',name:'Squareworld',category:'Mathematics',rule:'Chebyshev distance',original:'Euclidean distance',formula:'d = max(|Δx|, |Δy|)',explanation:'Points at distance one form an axis-aligned square. In this metric, its perimeter is 8 units and diameter is 2 units, so the metric ratio is 4.',interpretation:'Square wheels and cubic balls are visual metaphors, not consequences forced by changing a distance function.',accent:'#efb66f',mediaFolder:'squareworld',diagram:'chebyshev' },
  { id:'diamondworld',channel:'03',name:'Diamondworld',category:'Mathematics',rule:'Manhattan distance',original:'Euclidean distance',formula:'d = |Δx| + |Δy|',explanation:'Points at distance one form a diamond. Its metric perimeter is 8 units and diameter is 2 units, so the metric ratio is 4.',interpretation:'Diamond-shaped everyday objects are speculative art direction, not a theorem about materials.',accent:'#d9b4e8',mediaFolder:'diamondworld',diagram:'manhattan' },
  { id:'lagworld',channel:'04',name:'Lagworld',category:'Physics',rule:'Dramatically slower light',original:'Standard speed of light',formula:'travel time = distance / speed',explanation:'Reducing the speed at which visual information travels makes distant events arrive later. The exact view depends on motion, geometry and the chosen physics.',interpretation:'Chromatic trails and distorted perspectives are speculative visualizations, not exact physical simulations.',accent:'#89dcd4',mediaFolder:'lagworld',diagram:'light' },
  { id:'ghostworld',channel:'05',name:'Ghostworld',category:'Physics',rule:'Altered matter interaction',original:'Ordinary matter interaction',explanation:'This universe assumes objects can overlap or pass through selected surfaces. No established physical model is claimed here.',interpretation:'Transparency and overlapping solids communicate a fictional rule; this is not an effect of gravity.',accent:'#b7abe8',mediaFolder:'ghostworld',diagram:'matter' },
  { id:'bubbleworld',channel:'06',name:'Bubbleworld',category:'Mathematics',rule:'Positive spatial curvature',original:'Flat Euclidean geometry',formula:'triangle angle sum > 180°',explanation:'On a sphere, geodesics are great-circle arcs. A triangle between the north pole and two equator points 90° apart has three right angles, summing to 270°.',interpretation:'Spherical buildings and curved horizons are artistic interpretations of a curved-space setting.',accent:'#ecb9c6',mediaFolder:'bubbleworld',diagram:'sphere' },
];
// Add "universe/scene" entries when an MP4 is present. Images use the predictable folder layout.
export const videoAssets = new Set<string>([]);
// The leaf with square raised facets is assigned to Chebyshev (Squareworld);
// the leaf with diamond-like recessed facets is assigned to Manhattan (Diamondworld).
// These are artistic visualizations of the metrics, not mathematical consequences.
const additionalSceneAvailability: Partial<Record<SceneId, readonly string[]>> = {
  nature: ['earth', 'squareworld', 'diamondworld', 'bubbleworld'],
  automotive: ['earth', 'squareworld', 'bubbleworld'],
};
export const hasScene = (universe: Universe, scene: SceneId) => !additionalSceneAvailability[scene] || additionalSceneAvailability[scene].includes(universe.id);
export const media = (universe: Universe, scene: SceneId) => ({ image: `/media/${universe.mediaFolder}/${scene}.jpg`, video: videoAssets.has(`${universe.id}/${scene}`) ? `/media/${universe.mediaFolder}/${scene}.mp4` : undefined });
export const distanceExample = { from:[0,0], to:[3,4], euclidean:5, manhattan:7, chebyshev:4 };
