import React, { useState, useEffect } from "react"

type ImpactLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"

type InfrastructureType =
  | "DAM"
  | "BRIDGE"
  | "BARRAGE"
  | "EMBANKMENT"
  | "WATER_TREATMENT"
  | "INDUSTRIAL"
  | "HYDROPOWER"

interface Infrastructure {
  id: string
  name: string
  infra_type: InfrastructureType
  river_name: string
  latitude: number
  longitude: number
  construction_year: number
  impact_level: ImpactLevel
  impact_score: number
}

interface ImpactSimulationRequest {
  lat: number
  lon: number
  infra_type: InfrastructureType
  river_width: number
  distance_to_wildlife: number
  footprint_area: number
}

interface ImpactSimulationResult {
  impact_level: ImpactLevel
  impact_score: number
  confidence: number
}

const MOCK_INFRASTRUCTURE: Infrastructure[] = [
  {
    id: "INF_001",
    name: "Proposed Tehri Extension",
    infra_type: "DAM",
    river_name: "Bhagirathi",
    latitude: 30.3753,
    longitude: 78.4804,
    construction_year: 2025,
    impact_level: "HIGH",
    impact_score: 82.4,
  },
  {
    id: "INF_002",
    name: "Haridwar Bypass Bridge",
    infra_type: "BRIDGE",
    river_name: "Ganga",
    latitude: 29.9457,
    longitude: 78.1642,
    construction_year: 2018,
    impact_level: "MEDIUM",
    impact_score: 47.9,
  },
  {
    id: "INF_003",
    name: "Downstream Barrage",
    infra_type: "BARRAGE",
    river_name: "Bhagirathi",
    latitude: 30.2101,
    longitude: 78.392,
    construction_year: 2012,
    impact_level: "CRITICAL",
    impact_score: 91.2,
  },
]

function impactLevelColor(level: ImpactLevel): string {
  switch (level) {
    case "LOW":
      return "#16a34a"
    case "MEDIUM":
      return "#ca8a04"
    case "HIGH":
      return "#ea580c"
    case "CRITICAL":
      return "#b91c1c"
    default:
      return "#6b7280"
  }
}

function infraTypeLabel(t: InfrastructureType): string {
  switch (t) {
    case "DAM":
      return "Dam"
    case "BRIDGE":
      return "Bridge"
    case "BARRAGE":
      return "Barrage"
    case "EMBANKMENT":
      return "Embankment"
    case "WATER_TREATMENT":
      return "Water treatment"
    case "INDUSTRIAL":
      return "Industrial"
    case "HYDROPOWER":
      return "Hydropower"
    default:
      return t
  }
}

const INFRA_TYPES: InfrastructureType[] = [
  "DAM",
  "BRIDGE",
  "BARRAGE",
  "EMBANKMENT",
  "WATER_TREATMENT",
  "INDUSTRIAL",
  "HYDROPOWER",
]

const App: React.FC = () => {
  const [infrastructure, setInfrastructure] =
    useState<Infrastructure[]>(MOCK_INFRASTRUCTURE)
  const [selectedInfra, setSelectedInfra] = useState<Infrastructure | null>(
    MOCK_INFRASTRUCTURE[0]
  )

  const [simForm, setSimForm] = useState<ImpactSimulationRequest>({
    lat: 30.5,
    lon: 78.5,
    infra_type: "BRIDGE",
    river_width: 150,
    distance_to_wildlife: 800,
    footprint_area: 42000000,
  })

  const [simResult, setSimResult] = useState<ImpactSimulationResult | null>(
    null
  )
  const [isSimulating, setIsSimulating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!selectedInfra && infrastructure.length > 0) {
      setSelectedInfra(infrastructure[0])
    }
  }, [infrastructure, selectedInfra])

  function handleSimInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setSimForm(prev => {
      if (
        name === "infra_type" &&
        INFRA_TYPES.includes(value as InfrastructureType)
      ) {
        return { ...prev, infra_type: value as InfrastructureType }
      }

      if (
        name === "lat" ||
        name === "lon" ||
        name === "river_width" ||
        name === "distance_to_wildlife" ||
        name === "footprint_area"
      ) {
        return { ...prev, [name]: Number(value) }
      }

      return prev
    })
  }

  async function runSimulation() {
    setIsSimulating(true)
    setError(null)

    try {
      // In production, call your Python backend here:
      // const res = await fetch("/api/predict-impact", { ... })
      // const data = await res.json()

      // For now, fake the same thresholds used in backend
      const density = infrastructure.length
      const distanceToNearest = 0.8
      const terrainStd = 60
      let score = 0

      if (density > 5) score += 30
      if (distanceToNearest < 1.0) score += 25
      if (terrainStd > 50) score += 20

      let level: ImpactLevel
      if (score < 25) level = "LOW"
      else if (score < 50) level = "MEDIUM"
      else if (score < 75) level = "HIGH"
      else level = "CRITICAL"

      const result: ImpactSimulationResult = {
        impact_level: level,
        impact_score: 60 + Math.random() * 30,
        confidence: 0.7,
      }

      setSimResult(result)
    } catch (e) {
      setError("Simulation failed. Check backend API wiring.")
    } finally {
      setIsSimulating(false)
    }
  }

  const avgScore =
    infrastructure.reduce((sum, i) => sum + i.impact_score, 0) /
    infrastructure.length

  const criticalCount = infrastructure.filter(
    i => i.impact_level === "CRITICAL"
  ).length

  const highOrCritical = infrastructure.filter(i =>
    ["HIGH", "CRITICAL"].includes(i.impact_level)
  ).length

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        backgroundColor: "#0f172a",
        color: "#e5e7eb",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: 260,
          padding: "24px 16px",
          borderRight: "1px solid rgba(148, 163, 184, 0.3)",
          background:
            "linear-gradient(to bottom, #020617 0%, #020617 60%, #0f172a 100%)",
        }}
      >
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#38bdf8",
              marginBottom: 4,
            }}
          >
            Riverathon 1.0
          </div>
          <div style={{ fontSize: 14, color: "#9ca3af" }}>
            National River Infrastructure Intelligence Console
          </div>
        </div>

        <nav style={{ fontSize: 13, color: "#9ca3af" }}>
          <div style={{ marginBottom: 16, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "#6b7280" }}>
            Views
          </div>
          <div
            style={{
              padding: "8px 10px",
              borderRadius: 8,
              background:
                "linear-gradient(to right, rgba(56,189,248,0.12), rgba(56,189,248,0.02))",
              border: "1px solid rgba(56,189,248,0.4)",
              color: "#e5e7eb",
              fontWeight: 500,
              marginBottom: 6,
              cursor: "default",
            }}
          >
            Infrastructure portfolio
          </div>
          <div
            style={{
              padding: "8px 10px",
              borderRadius: 8,
              border: "1px solid rgba(148,163,184,0.25)",
              marginBottom: 6,
              cursor: "default",
            }}
          >
            Ecological impact
          </div>
          <div
            style={{
              padding: "8px 10px",
              borderRadius: 8,
              border: "1px solid rgba(148,163,184,0.25)",
              marginBottom: 6,
              cursor: "default",
            }}
          >
            LiDAR insights
          </div>
        </nav>

        <div
          style={{
            marginTop: "auto",
            fontSize: 11,
            color: "#6b7280",
            position: "absolute",
            bottom: 16,
          }}
        >
          <div>Team Nirman</div>
          <div style={{ fontSize: 10 }}>Prototype console. Not legal advice.</div>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: "24px 28px" }}>
        {/* Header */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 24,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: "0.03em",
              }}
            >
              River Infrastructure Overview
            </h1>
            <p style={{ fontSize: 13, color: "#9ca3af", marginTop: 4 }}>
              Inventory of assets on regulated river corridors with ecological
              impact status.
            </p>
          </div>
        </header>

        {/* Top metrics */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <MetricCard
            label="Total assets tracked"
            value={infrastructure.length.toString()}
            subtitle="Across all river systems in scope"
          />
          <MetricCard
            label="Average impact score"
            value={avgScore.toFixed(1)}
            subtitle="0 to 100 ecological impact composite"
          />
          <MetricCard
            label="High or critical assets"
            value={`${highOrCritical} (${criticalCount} critical)`}
            subtitle="Priority for regulatory review"
          />
        </section>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2.2fr) minmax(0, 1.4fr)",
            gap: 20,
          }}
        >
          {/* Infrastructure table */}
          <section
            style={{
              background: "rgba(15,23,42,0.9)",
              borderRadius: 16,
              border: "1px solid rgba(148,163,184,0.35)",
              padding: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#9ca3af",
                  }}
                >
                  Infrastructure portfolio
                </h2>
                <p style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>
                  Sorted by ecological impact score.
                </p>
              </div>
            </div>

            <div
              style={{
                borderRadius: 12,
                border: "1px solid rgba(55,65,81,0.9)",
                overflow: "hidden",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 12,
                }}
              >
                <thead
                  style={{
                    background:
                      "linear-gradient(to right, #020617 0%, #020617 40%, #0b1120 100%)",
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    fontSize: 10,
                    color: "#6b7280",
                  }}
                >
                  <tr>
                    <th style={thStyle}>Asset</th>
                    <th style={thStyle}>Type</th>
                    <th style={thStyle}>River</th>
                    <th style={thStyle}>Commissioned</th>
                    <th style={thStyle}>Impact</th>
                    <th style={thStyle}>Score</th>
                  </tr>
                </thead>
                <tbody>
                  {infrastructure
                    .slice()
                    .sort((a, b) => b.impact_score - a.impact_score)
                    .map(item => (
                      <tr
                        key={item.id}
                        onClick={() => setSelectedInfra(item)}
                        style={{
                          cursor: "pointer",
                          backgroundColor:
                            selectedInfra?.id === item.id
                              ? "rgba(30,64,175,0.45)"
                              : "rgba(15,23,42,0.9)",
                        }}
                      >
                        <td style={tdStyle}>
                          <div style={{ fontWeight: 500 }}>{item.name}</div>
                          <div
                            style={{
                              fontSize: 11,
                              color: "#9ca3af",
                              marginTop: 2,
                            }}
                          >
                            {item.latitude.toFixed(3)},{" "}
                            {item.longitude.toFixed(3)}
                          </div>
                        </td>
                        <td style={tdStyle}>
                          <span style={{ fontSize: 11, color: "#e5e7eb" }}>
                            {infraTypeLabel(item.infra_type)}
                          </span>
                        </td>
                        <td style={tdStyle}>{item.river_name}</td>
                        <td style={tdStyle}>{item.construction_year}</td>
                        <td style={tdStyle}>
                          <ImpactPill level={item.impact_level} />
                        </td>
                        <td style={tdStyle}>{item.impact_score.toFixed(1)}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Detail + simulation */}
          <section
            style={{
              display: "grid",
              gridTemplateRows: "minmax(0, 1.1fr) minmax(0, 1.1fr)",
              gap: 12,
            }}
          >
            {/* Detail card */}
            <div
              style={{
                background: "rgba(15,23,42,0.9)",
                borderRadius: 16,
                border: "1px solid rgba(148,163,184,0.35)",
                padding: 14,
              }}
            >
              <h2
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#9ca3af",
                  marginBottom: 6,
                }}
              >
                Asset detail
              </h2>
              {selectedInfra ? (
                <div style={{ fontSize: 12 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    {selectedInfra.name}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#9ca3af",
                      marginTop: 2,
                      marginBottom: 8,
                    }}
                  >
                    {infraTypeLabel(selectedInfra.infra_type)} on{" "}
                    {selectedInfra.river_name}
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                      gap: 6,
                      marginBottom: 8,
                    }}
                  >
                    <DetailRow
                      label="Coordinates"
                      value={`${selectedInfra.latitude.toFixed(
                        3
                      )}, ${selectedInfra.longitude.toFixed(3)}`}
                    />
                    <DetailRow
                      label="Commissioned"
                      value={selectedInfra.construction_year.toString()}
                    />
                    <DetailRow
                      label="Impact score"
                      value={selectedInfra.impact_score.toFixed(1)}
                    />
                    <DetailRow
                      label="Impact level"
                      value={
                        <ImpactPill level={selectedInfra.impact_level} small />
                      }
                    />
                  </div>

                  <div
                    style={{
                      fontSize: 11,
                      color: "#6b7280",
                      borderTop: "1px solid rgba(55,65,81,0.8)",
                      paddingTop: 6,
                      marginTop: 8,
                    }}
                  >
                    This view is intended for planning desks and regulatory
                    teams aligning infrastructure decisions with ecological
                    constraints.
                  </div>
                </div>
              ) : (
                <div style={{ fontSize: 12, color: "#6b7280" }}>
                  Select an asset from the table to see detail.
                </div>
              )}
            </div>

            {/* Simulation card */}
            <div
              style={{
                background: "rgba(15,23,42,0.9)",
                borderRadius: 16,
                border: "1px solid rgba(56,189,248,0.5)",
                padding: 14,
              }}
            >
              <h2
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#38bdf8",
                  marginBottom: 4,
                }}
              >
                New project impact simulator
              </h2>
              <p
                style={{
                  fontSize: 11,
                  color: "#9ca3af",
                  marginBottom: 10,
                }}
              >
                Draft coordinates and high level footprint. Backend model
                returns a coarse impact level for early risk screening.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 8,
                  fontSize: 11,
                  marginBottom: 8,
                }}
              >
                <LabeledInput
                  label="Latitude"
                  name="lat"
                  type="number"
                  value={simForm.lat}
                  onChange={handleSimInputChange}
                />
                <LabeledInput
                  label="Longitude"
                  name="lon"
                  type="number"
                  value={simForm.lon}
                  onChange={handleSimInputChange}
                />
                <LabeledSelect
                  label="Infrastructure type"
                  name="infra_type"
                  value={simForm.infra_type}
                  onChange={handleSimInputChange}
                  options={INFRA_TYPES}
                  getLabel={infraTypeLabel}
                />
                <LabeledInput
                  label="River width (m)"
                  name="river_width"
                  type="number"
                  value={simForm.river_width}
                  onChange={handleSimInputChange}
                />
                <LabeledInput
                  label="Distance to wildlife area (m)"
                  name="distance_to_wildlife"
                  type="number"
                  value={simForm.distance_to_wildlife}
                  onChange={handleSimInputChange}
                />
                <LabeledInput
                  label="Footprint area (m²)"
                  name="footprint_area"
                  type="number"
                  value={simForm.footprint_area}
                  onChange={handleSimInputChange}
                />
              </div>

              <button
                onClick={runSimulation}
                disabled={isSimulating}
                style={{
                  marginTop: 4,
                  marginBottom: 8,
                  padding: "6px 10px",
                  fontSize: 12,
                  borderRadius: 999,
                  border: "1px solid rgba(56,189,248,0.8)",
                  background:
                    "linear-gradient(to right, #0ea5e9, #22d3ee, #38bdf8)",
                  color: "#0b1120",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  cursor: isSimulating ? "wait" : "pointer",
                  opacity: isSimulating ? 0.7 : 1,
                }}
              >
                {isSimulating ? "Running simulation..." : "Run impact simulation"}
              </button>

              {error && (
                <div
                  style={{
                    fontSize: 11,
                    color: "#f97316",
                    marginTop: 4,
                  }}
                >
                  {error}
                </div>
              )}

              {simResult && (
                <div
                  style={{
                    marginTop: 8,
                    paddingTop: 8,
                    borderTop: "1px solid rgba(55,65,81,0.9)",
                    fontSize: 12,
                  }}
                >
                  <div style={{ marginBottom: 4, fontWeight: 500 }}>
                    Simulation output
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <ImpactPill level={simResult.impact_level} />
                    <span>
                      Score: {simResult.impact_score.toFixed(1)} / 100
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: "#9ca3af" }}>
                    Model confidence:{" "}
                    {(simResult.confidence * 100).toFixed(0)} percent. This is
                    an early stage screening tool. Final decisions must use
                    detailed hydrological and environmental assessment.
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

const thStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "8px 10px",
  borderBottom: "1px solid rgba(55,65,81,0.9)",
}

const tdStyle: React.CSSProperties = {
  padding: "8px 10px",
  borderBottom: "1px solid rgba(31,41,55,0.9)",
  fontSize: 12,
}

const ImpactPill: React.FC<{ level: ImpactLevel; small?: boolean }> = ({
  level,
  small,
}) => {
  const color = impactLevelColor(level)
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: small ? "2px 6px" : "3px 9px",
        borderRadius: 999,
        border: `1px solid ${color}`,
        backgroundColor: "rgba(15,23,42,0.9)",
        fontSize: small ? 10 : 11,
        fontWeight: 500,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: color,
        }}
      />
      <span>{level}</span>
    </span>
  )
}

const DetailRow: React.FC<{ label: string; value: React.ReactNode }> = ({
  label,
  value,
}) => (
  <div>
    <div
      style={{
        fontSize: 10,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        color: "#6b7280",
        marginBottom: 2,
      }}
    >
      {label}
    </div>
    <div style={{ fontSize: 12 }}>{value}</div>
  </div>
)

interface LabeledInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

const LabeledInput: React.FC<LabeledInputProps> = ({
  label,
  ...inputProps
}) => (
  <label style={{ display: "flex", flexDirection: "column", gap: 3 }}>
    <span
      style={{
        fontSize: 10,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        color: "#9ca3af",
      }}
    >
      {label}
    </span>
    <input
      {...inputProps}
      style={{
        fontSize: 11,
        padding: "5px 7px",
        borderRadius: 8,
        border: "1px solid rgba(55,65,81,0.9)",
        backgroundColor: "#020617",
        color: "#e5e7eb",
        outline: "none",
      }}
    />
  </label>
)

interface LabeledSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: InfrastructureType[]
  getLabel: (t: InfrastructureType) => string
}

const LabeledSelect: React.FC<LabeledSelectProps> = ({
  label,
  options,
  getLabel,
  ...selectProps
}) => (
  <label style={{ display: "flex", flexDirection: "column", gap: 3 }}>
    <span
      style={{
        fontSize: 10,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        color: "#9ca3af",
      }}
    >
      {label}
    </span>
    <select
      {...selectProps}
      style={{
        fontSize: 11,
        padding: "5px 7px",
        borderRadius: 8,
        border: "1px solid rgba(55,65,81,0.9)",
        backgroundColor: "#020617",
        color: "#e5e7eb",
        outline: "none",
      }}
    >
      {options.map(opt => (
        <option key={opt} value={opt}>
          {getLabel(opt)}
        </option>
      ))}
    </select>
  </label>
)

export default App
