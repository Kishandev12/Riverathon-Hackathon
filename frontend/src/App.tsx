import React, { memo, useCallback, useMemo, useState } from "react"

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
  const infrastructure = MOCK_INFRASTRUCTURE
  const [selectedInfra, setSelectedInfra] = useState<Infrastructure | null>(MOCK_INFRASTRUCTURE[0])

  const [simForm, setSimForm] = useState<ImpactSimulationRequest>({
    lat: 30.5,
    lon: 78.5,
    infra_type: "BRIDGE",
    river_width: 150,
    distance_to_wildlife: 800,
    footprint_area: 42000000,
  })

  const [simResult, setSimResult] = useState<ImpactSimulationResult | null>(null)
  const [isSimulating, setIsSimulating] = useState(false)

  const handleSimInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target

      if (name === "infra_type") {
        setSimForm(prev => ({ ...prev, infra_type: value as InfrastructureType }))
        return
      }

      setSimForm(prev => ({ ...prev, [name]: Number(value) }))
    },
    []
  )

  const runSimulation = useCallback(async () => {
    setIsSimulating(true)

    const density = infrastructure.length
    const distanceToNearest = 0.8
    const terrainStd = 60

    let score = 0
    if (density > 5) score += 30
    if (distanceToNearest < 1) score += 25
    if (terrainStd > 50) score += 20

    let level: ImpactLevel
    if (score < 25) level = "LOW"
    else if (score < 50) level = "MEDIUM"
    else if (score < 75) level = "HIGH"
    else level = "CRITICAL"

    setSimResult({
      impact_level: level,
      impact_score: 60 + Math.random() * 30,
      confidence: 0.7,
    })

    setIsSimulating(false)
  }, [infrastructure.length])

  const { avgScore, criticalCount, highOrCritical, sortedInfrastructure } = useMemo(() => {
    const total = infrastructure.length
    const avg = infrastructure.reduce((sum, item) => sum + item.impact_score, 0) / total
    const critical = infrastructure.filter(item => item.impact_level === "CRITICAL").length
    const highCritical = infrastructure.filter(item =>
      ["HIGH", "CRITICAL"].includes(item.impact_level)
    ).length
    const sorted = infrastructure.slice().sort((a, b) => b.impact_score - a.impact_score)

    return {
      avgScore: avg,
      criticalCount: critical,
      highOrCritical: highCritical,
      sortedInfrastructure: sorted,
    }
  }, [infrastructure])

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
      <aside
        style={{
          width: 260,
          padding: "24px 16px",
          borderRight: "1px solid rgba(148, 163, 184, 0.3)",
          background: "linear-gradient(to bottom, #020617 0%, #020617 60%, #0f172a 100%)",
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
      </aside>

      <main style={{ flex: 1, padding: "24px 28px" }}>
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
              Inventory of assets on regulated river corridors with ecological impact status.
            </p>
          </div>
        </header>

        <MetricRow
          total={infrastructure.length}
          avg={avgScore}
          highCritical={highOrCritical}
          critical={criticalCount}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2.2fr) minmax(0, 1.4fr)",
            gap: 20,
          }}
        >
          <PortfolioSection
            data={sortedInfrastructure}
            selected={selectedInfra}
            select={setSelectedInfra}
          />

          <SimulationSection
            simForm={simForm}
            change={handleSimInputChange}
            run={runSimulation}
            simResult={simResult}
            isSimulating={isSimulating}
            selectedInfra={selectedInfra}
          />
        </div>
      </main>
    </div>
  )
}

const MetricRow = memo(
  ({
    total,
    avg,
    highCritical,
    critical,
  }: {
    total: number
    avg: number
    highCritical: number
    critical: number
  }) => (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: 16,
        marginBottom: 24,
      }}
    >
      <MetricCard label="Total assets tracked" value={String(total)} subtitle="Across systems" />
      <MetricCard
        label="Average impact score"
        value={avg.toFixed(1)}
        subtitle="0-100 Ecological impact"
      />
      <MetricCard
        label="High or critical assets"
        value={`${highCritical} (${critical} critical)`}
        subtitle="Priority review"
      />
    </section>
  )
)

const MetricCard = memo(
  ({
    label,
    value,
    subtitle,
  }: {
    label: string
    value: string
    subtitle: string
  }) => (
    <div
      style={{
        padding: 16,
        borderRadius: 12,
        border: "1px solid rgba(148,163,184,0.3)",
        background: "rgba(15,23,42,0.9)",
      }}
    >
      <div style={{ fontSize: 13, color: "#9ca3af" }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 600, margin: "6px 0" }}>{value}</div>
      <div style={{ fontSize: 11, color: "#6b7280" }}>{subtitle}</div>
    </div>
  )
)

const PortfolioSection = memo(
  ({
    data,
    selected,
    select,
  }: {
    data: Infrastructure[]
    selected: Infrastructure | null
    select: (x: Infrastructure) => void
  }) => {
    return (
      <section
        style={{
          background: "rgba(15,23,42,0.9)",
          borderRadius: 16,
          border: "1px solid rgba(148,163,184,0.35)",
          padding: 16,
        }}
      >
        <h2
          style={{
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#9ca3af",
            marginBottom: 8,
          }}
        >
          Infrastructure Portfolio
        </h2>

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
                background: "linear-gradient(to right, #020617 0%, #020617 40%, #0b1120 100%)",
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
              {data.map(item => (
                <tr
                  key={item.id}
                  onClick={() => select(item)}
                  style={{
                    cursor: "pointer",
                    backgroundColor:
                      selected?.id === item.id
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
                      {item.latitude.toFixed(3)}, {item.longitude.toFixed(3)}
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
    )
  }
)

const SimulationSection = memo(
  ({
    simForm,
    change,
    run,
    simResult,
    isSimulating,
    selectedInfra,
  }: {
    simForm: ImpactSimulationRequest
    change: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
    run: () => Promise<void>
    simResult: ImpactSimulationResult | null
    isSimulating: boolean
    selectedInfra: Infrastructure | null
  }) => {
    return (
      <section
        style={{
          display: "grid",
          gridTemplateRows: "minmax(0, 1.1fr) minmax(0, 1.1fr)",
          gap: 12,
        }}
      >
        <div
          style={{
            background: "rgba(15,23,42,0.9)",
            borderRadius: 16,
            border: "1px solid rgba(148,163,184,0.35)",
            padding: 14,
          }}
        >
          {selectedInfra && (
            <>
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
                Asset Detail
              </h2>
              <div style={{ fontSize: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{selectedInfra.name}</div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#9ca3af",
                    marginTop: 2,
                    marginBottom: 8,
                  }}
                >
                  {infraTypeLabel(selectedInfra.infra_type)} on {selectedInfra.river_name}
                </div>
              </div>
            </>
          )}
        </div>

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
            New Project Impact Simulator
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 8,
              fontSize: 11,
              marginBottom: 8,
            }}
          >
            <LabeledInput label="Latitude" name="lat" type="number" value={simForm.lat} onChange={change} />
            <LabeledInput label="Longitude" name="lon" type="number" value={simForm.lon} onChange={change} />
            <LabeledSelect label="Type" name="infra_type" value={simForm.infra_type} onChange={change} options={INFRA_TYPES} getLabel={infraTypeLabel} />
            <LabeledInput label="River width" name="river_width" type="number" value={simForm.river_width} onChange={change} />
            <LabeledInput label="Dist wildlife" name="distance_to_wildlife" type="number" value={simForm.distance_to_wildlife} onChange={change} />
            <LabeledInput label="Footprint" name="footprint_area" type="number" value={simForm.footprint_area} onChange={change} />
          </div>

          <button
            onClick={run}
            disabled={isSimulating}
            style={{
              padding: "6px 10px",
              fontSize: 12,
              borderRadius: 999,
              border: "1px solid rgba(56,189,248,0.8)",
              background: "linear-gradient(to right, #0ea5e9, #22d3ee, #38bdf8)",
              color: "#0b1120",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              cursor: isSimulating ? "wait" : "pointer",
              opacity: isSimulating ? 0.7 : 1,
              marginBottom: 8,
            }}
          >
            {isSimulating ? "Running..." : "Run impact simulation"}
          </button>

          {simResult && (
            <div
              style={{
                marginTop: 8,
                paddingTop: 8,
                borderTop: "1px solid rgba(55,65,81,0.9)",
                fontSize: 12,
              }}
            >
              <div style={{ marginBottom: 4, fontWeight: 500 }}>Simulation output</div>
              <ImpactPill level={simResult.impact_level} />
              <div>Score: {simResult.impact_score.toFixed(1)}</div>
            </div>
          )}
        </div>
      </section>
    )
  }
)

const LabeledInput = memo(
  ({
    label,
    ...inputProps
  }: {
    label: string
  } & React.InputHTMLAttributes<HTMLInputElement>) => (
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
)

const LabeledSelect = memo(
  ({
    label,
    options,
    getLabel,
    ...selectProps
  }: {
    label: string
    options: InfrastructureType[]
    getLabel: (t: InfrastructureType) => string
  } & React.SelectHTMLAttributes<HTMLSelectElement>) => (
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
)

const ImpactPill = memo(({ level }: { level: ImpactLevel }) => {
  const color = impactLevelColor(level)
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "3px 9px",
        borderRadius: 999,
        border: `1px solid ${color}`,
        backgroundColor: "rgba(15,23,42,0.9)",
        fontSize: 11,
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
})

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

export default App
