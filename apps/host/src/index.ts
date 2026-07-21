// Dynamic import is required in MF v2 host — do not import bootstrap.tsx statically.
// The async boundary ensures shared modules are resolved before app code runs.
import("./bootstrap")
