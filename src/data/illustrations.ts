// Stable project and paper identifiers keep illustrations independent of title changes.
const scenes = [
  { id: "waves", arxiv: "2401.08573", name: "WAVES", alt: "A detector scans an edited coastal image for a hidden watermark." },
  { id: "mementos", arxiv: "2401.10529", name: "Mementos", alt: "Three successive frames show a seedling growing into a sunflower." },
  { id: "easy-to-hard-vision", arxiv: "2108.06011", name: "Easy-to-Hard", alt: "A path connects the start and goal in a small maze, then in a larger maze." },
  { id: "latentshield", arxiv: "2612.12681", name: "LatentShield", alt: "Two streams of hidden states feed a gauge that estimates risk before an agent responds." },
  { id: "tracegen", arxiv: "2511.21690", name: "TraceGen", alt: "Two colored paths follow points on a moving cup across video frames." },
  { id: "mu0", arxiv: "2606.13769", name: "μ₀", alt: "Curved paths show the predicted movement of three points on an object held by a robot gripper." },
  { id: "momagraph", arxiv: "2512.16909", name: "MomaGraph", alt: "A scene graph links a drawer to its handle and the objects inside it." },
  { id: "tracevla", arxiv: "2412.10345", name: "TraceVLA", alt: "Colored trails show the recent paths of points in a robot’s view." },
  { id: "aura", arxiv: "2610.34452", name: "AuRA", alt: "A digital model reproduces how a flexible object bends as a robot lifts it." },
  { id: "morse-500", arxiv: "2506.05523", name: "MORSE-500", alt: "A sequence of moves rearranges disks on three pegs." },
  { id: "autohallusion", arxiv: "2406.10900", name: "AutoHallusion", alt: "Two versions of a scene with a teapot differ in whether a cup is present." },
  { id: "low-frequency-trap", arxiv: "2608.06361", name: "The Low-Frequency Trap", alt: "A timeline tracks each time a moving ball hits a wall." },
  { id: "ica-lens", arxiv: "2606.11722", name: "ICA Lens", alt: "A magnifier highlights patterns in a grid of model activations." },
  { id: "flowbank", arxiv: "2606.11290", name: "FlowBank", alt: "A query selects a workflow from a bank of three possible routes." },
  { id: "who-should-know-what", arxiv: "2611.07667", name: "Who Should Know What?", alt: "Two agents see goods ranked by preference, then coin stacks reveal the value of each good." },
  { id: "meta2", arxiv: "2611.05139", name: "Meta²", alt: "Past training runs inform a guide that helps an agent adapt its tools." },
  { id: "roleflow", arxiv: "2610.30429", name: "RoleFlow", alt: "A team adds a coding specialist between the planner and the validator." },
  { id: "ladders-of-thought", arxiv: "2609.25643", name: "Ladders of Thought", alt: "A question moves between books representing different levels of difficulty." },
  { id: "mathadv", arxiv: "2608.25449", name: "MathAdv", alt: "Four triangles rearrange inside a square to show two ways to express the same area." },
  { id: "ai-reviewers", arxiv: "2609.20942", name: "When AI Reviews Train AI Reviewers", alt: "Review ratings converge as AI-generated reviews feed back into training." },
  { id: "fly-by-code", arxiv: "2610.12549", name: "Fly-by-Code", alt: "A drone changes its viewpoint to check whether a bottle landed in a basket." },
  { id: "dex-one2many", arxiv: "2610.12470", name: "Dex-One2Many", alt: "One video of a human grasping a can guides two different robot grasps." },
];

export function illustrationFor(key?: string) {
  const id = key === "waves-robust" || key === "waves-safety" ? "waves" : key;
  return scenes.find(scene => scene.id === id || scene.arxiv === id);
}
