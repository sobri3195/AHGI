import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  MapPin, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Users,
  Activity,
  Maximize2,
  Download,
  RefreshCw
} from 'lucide-react'

interface ProvinceData {
  id: string
  name: string
  cases: number
  incidence: number // per 100,000 population
  trend: 'up' | 'down' | 'stable'
  trendPercentage: number
  population: number
  color: string
  coordinates: { x: number; y: number }
}

export default function IndonesiaTBHeatmap() {
  const [selectedProvince, setSelectedProvince] = useState<ProvinceData | null>(null)
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map')
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  // Data TB per provinsi (data simulasi - dalam production gunakan real data dari API)
  const provinceData: ProvinceData[] = [
    // Sumatera
    { id: 'aceh', name: 'Aceh', cases: 12450, incidence: 228, trend: 'down', trendPercentage: -5.2, population: 5450000, color: '#dc2626', coordinates: { x: 15, y: 15 } },
    { id: 'sumut', name: 'Sumatera Utara', cases: 28900, incidence: 198, trend: 'stable', trendPercentage: 0.8, population: 14600000, color: '#ea580c', coordinates: { x: 18, y: 22 } },
    { id: 'sumbar', name: 'Sumatera Barat', cases: 11200, incidence: 210, trend: 'down', trendPercentage: -3.1, population: 5340000, color: '#ea580c', coordinates: { x: 12, y: 28 } },
    { id: 'riau', name: 'Riau', cases: 13800, incidence: 220, trend: 'up', trendPercentage: 4.5, population: 6270000, color: '#dc2626', coordinates: { x: 20, y: 32 } },
    { id: 'jambi', name: 'Jambi', cases: 7800, incidence: 225, trend: 'stable', trendPercentage: 1.2, population: 3470000, color: '#dc2626', coordinates: { x: 18, y: 38 } },
    { id: 'sumsel', name: 'Sumatera Selatan', cases: 18500, incidence: 218, trend: 'down', trendPercentage: -2.8, population: 8480000, color: '#ea580c', coordinates: { x: 20, y: 44 } },
    { id: 'bengkulu', name: 'Bengkulu', cases: 4200, incidence: 215, trend: 'stable', trendPercentage: 0.5, population: 1950000, color: '#ea580c', coordinates: { x: 15, y: 44 } },
    { id: 'lampung', name: 'Lampung', cases: 18200, incidence: 212, trend: 'down', trendPercentage: -4.3, population: 8600000, color: '#ea580c', coordinates: { x: 20, y: 52 } },
    
    // Jawa
    { id: 'banten', name: 'Banten', cases: 28900, incidence: 225, trend: 'up', trendPercentage: 3.7, population: 12850000, color: '#dc2626', coordinates: { x: 28, y: 60 } },
    { id: 'dki', name: 'DKI Jakarta', cases: 35600, incidence: 340, trend: 'up', trendPercentage: 5.8, population: 10470000, color: '#991b1b', coordinates: { x: 32, y: 60 } },
    { id: 'jabar', name: 'Jawa Barat', cases: 125000, incidence: 254, trend: 'up', trendPercentage: 6.2, population: 49200000, color: '#991b1b', coordinates: { x: 34, y: 62 } },
    { id: 'jateng', name: 'Jawa Tengah', cases: 89500, incidence: 245, trend: 'stable', trendPercentage: 1.5, population: 36500000, color: '#dc2626', coordinates: { x: 42, y: 62 } },
    { id: 'diy', name: 'DI Yogyakarta', cases: 9800, incidence: 265, trend: 'down', trendPercentage: -2.1, population: 3700000, color: '#dc2626', coordinates: { x: 43, y: 66 } },
    { id: 'jatim', name: 'Jawa Timur', cases: 98700, incidence: 238, trend: 'stable', trendPercentage: 0.9, population: 41500000, color: '#dc2626', coordinates: { x: 50, y: 64 } },
    
    // Kalimantan
    { id: 'kalbar', name: 'Kalimantan Barat', cases: 11200, incidence: 230, trend: 'down', trendPercentage: -3.5, population: 4870000, color: '#dc2626', coordinates: { x: 35, y: 35 } },
    { id: 'kalteng', name: 'Kalimantan Tengah', cases: 6100, incidence: 235, trend: 'stable', trendPercentage: 0.3, population: 2600000, color: '#dc2626', coordinates: { x: 42, y: 38 } },
    { id: 'kalsel', name: 'Kalimantan Selatan', cases: 9800, incidence: 242, trend: 'up', trendPercentage: 2.8, population: 4050000, color: '#dc2626', coordinates: { x: 45, y: 44 } },
    { id: 'kaltim', name: 'Kalimantan Timur', cases: 8900, incidence: 245, trend: 'up', trendPercentage: 4.1, population: 3640000, color: '#dc2626', coordinates: { x: 52, y: 40 } },
    { id: 'kaltara', name: 'Kalimantan Utara', cases: 1650, incidence: 238, trend: 'stable', trendPercentage: -0.5, population: 694000, color: '#dc2626', coordinates: { x: 50, y: 28 } },
    
    // Sulawesi
    { id: 'sulut', name: 'Sulawesi Utara', cases: 5800, incidence: 240, trend: 'down', trendPercentage: -2.9, population: 2420000, color: '#dc2626', coordinates: { x: 62, y: 20 } },
    { id: 'sulteng', name: 'Sulawesi Tengah', cases: 7200, incidence: 248, trend: 'stable', trendPercentage: 0.7, population: 2900000, color: '#dc2626', coordinates: { x: 60, y: 32 } },
    { id: 'sulsel', name: 'Sulawesi Selatan', cases: 22100, incidence: 252, trend: 'up', trendPercentage: 3.4, population: 8770000, color: '#dc2626', coordinates: { x: 58, y: 48 } },
    { id: 'sultra', name: 'Sulawesi Tenggara', cases: 6500, incidence: 250, trend: 'stable', trendPercentage: 1.1, population: 2600000, color: '#dc2626', coordinates: { x: 62, y: 46 } },
    { id: 'gorontalo', name: 'Gorontalo', cases: 2900, incidence: 245, trend: 'down', trendPercentage: -1.8, population: 1180000, color: '#dc2626', coordinates: { x: 64, y: 26 } },
    { id: 'sulbar', name: 'Sulawesi Barat', cases: 3400, incidence: 255, trend: 'up', trendPercentage: 2.2, population: 1330000, color: '#dc2626', coordinates: { x: 56, y: 42 } },
    
    // Bali & Nusa Tenggara
    { id: 'bali', name: 'Bali', cases: 9500, incidence: 220, trend: 'stable', trendPercentage: 0.4, population: 4320000, color: '#ea580c', coordinates: { x: 48, y: 68 } },
    { id: 'ntb', name: 'Nusa Tenggara Barat', cases: 11800, incidence: 235, trend: 'down', trendPercentage: -3.2, population: 5020000, color: '#dc2626', coordinates: { x: 52, y: 68 } },
    { id: 'ntt', name: 'Nusa Tenggara Timur', cases: 13200, incidence: 245, trend: 'stable', trendPercentage: 1.8, population: 5390000, color: '#dc2626', coordinates: { x: 60, y: 70 } },
    
    // Maluku & Papua
    { id: 'maluku', name: 'Maluku', cases: 4500, incidence: 258, trend: 'up', trendPercentage: 4.8, population: 1740000, color: '#dc2626', coordinates: { x: 70, y: 42 } },
    { id: 'malut', name: 'Maluku Utara', cases: 3100, incidence: 260, trend: 'up', trendPercentage: 5.2, population: 1190000, color: '#dc2626', coordinates: { x: 68, y: 30 } },
    { id: 'papua', name: 'Papua', cases: 8900, incidence: 268, trend: 'up', trendPercentage: 6.5, population: 3320000, color: '#991b1b', coordinates: { x: 82, y: 48 } },
    { id: 'papbar', name: 'Papua Barat', cases: 2500, incidence: 265, trend: 'up', trendPercentage: 5.9, population: 943000, color: '#dc2626', coordinates: { x: 74, y: 45 } },
  ]

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-red-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-green-500" />
      default:
        return <Activity className="h-4 w-4 text-yellow-500" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-red-600'
      case 'down':
        return 'text-green-600'
      default:
        return 'text-yellow-600'
    }
  }

  const getRiskLevel = (incidence: number) => {
    if (incidence >= 260) return { level: 'Sangat Tinggi', color: 'bg-red-600' }
    if (incidence >= 240) return { level: 'Tinggi', color: 'bg-orange-500' }
    if (incidence >= 220) return { level: 'Sedang', color: 'bg-yellow-500' }
    return { level: 'Rendah', color: 'bg-green-500' }
  }

  const totalCases = provinceData.reduce((sum, p) => sum + p.cases, 0)
  const avgIncidence = Math.round(provinceData.reduce((sum, p) => sum + p.incidence, 0) / provinceData.length)
  const highRiskProvinces = provinceData.filter(p => p.incidence >= 240).length

  const handleRefresh = () => {
    setLastUpdated(new Date())
    // In production, fetch new data from API
  }

  return (
    <Card className="p-6 shadow-card">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Indonesia TB Heatmap
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time case distribution • Updated {lastUpdated.toLocaleTimeString('id-ID')}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleRefresh}
          >
            <RefreshCw className="h-4 w-4 mr-1" />
            Refresh
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
          >
            {viewMode === 'map' ? 'List View' : 'Map View'}
          </Button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-1">
            <Users className="h-4 w-4" />
            <span className="text-xs font-medium">Total Kasus</span>
          </div>
          <p className="text-2xl font-bold">{totalCases.toLocaleString('id-ID')}</p>
          <p className="text-xs text-muted-foreground mt-1">Seluruh Indonesia</p>
        </div>
        
        <div className="bg-orange-50 dark:bg-orange-950 p-4 rounded-lg">
          <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 mb-1">
            <Activity className="h-4 w-4" />
            <span className="text-xs font-medium">Rata-rata Insiden</span>
          </div>
          <p className="text-2xl font-bold">{avgIncidence}</p>
          <p className="text-xs text-muted-foreground mt-1">Per 100,000 penduduk</p>
        </div>
        
        <div className="bg-red-50 dark:bg-red-950 p-4 rounded-lg">
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400 mb-1">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-xs font-medium">Provinsi Risiko Tinggi</span>
          </div>
          <p className="text-2xl font-bold">{highRiskProvinces}</p>
          <p className="text-xs text-muted-foreground mt-1">Insiden ≥ 240/100k</p>
        </div>
      </div>

      {viewMode === 'map' ? (
        <div className="space-y-4">
          {/* Interactive Map Visualization */}
          <div className="relative aspect-[16/10] bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 rounded-lg overflow-hidden border-2 border-dashed border-gray-300 dark:border-gray-700">
            {/* Map Background */}
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/20">
              <svg viewBox="0 0 100 80" className="w-full h-full">
                {/* Indonesia Map Outline (Simplified) */}
                <path
                  d="M10,15 L25,12 L35,18 L45,20 L55,18 L65,20 L75,22 L85,30 L88,40 L85,50 L78,58 L70,65 L60,70 L50,68 L40,65 L30,60 L20,52 L15,45 L12,35 L10,25 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  strokeDasharray="2,2"
                />
              </svg>
            </div>

            {/* Province Points */}
            {provinceData.map((province) => (
              <div
                key={province.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all hover:scale-150 hover:z-10"
                style={{
                  left: `${province.coordinates.x}%`,
                  top: `${province.coordinates.y}%`,
                }}
                onClick={() => setSelectedProvince(province)}
              >
                <div className="relative group">
                  {/* Point */}
                  <div
                    className="w-3 h-3 rounded-full border-2 border-white shadow-lg"
                    style={{ backgroundColor: province.color }}
                  />
                  
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    <div className="bg-white dark:bg-gray-800 px-3 py-2 rounded-lg shadow-xl border whitespace-nowrap">
                      <p className="font-semibold text-sm">{province.name}</p>
                      <p className="text-xs text-muted-foreground">{province.cases.toLocaleString()} kasus</p>
                      <p className="text-xs text-muted-foreground">Insiden: {province.incidence}/100k</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-xs">Rendah (&lt;220)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-xs">Sedang (220-239)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-xs">Tinggi (240-259)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-600"></div>
              <span className="text-xs">Sangat Tinggi (≥260)</span>
            </div>
          </div>

          {/* Selected Province Details */}
          {selectedProvince && (
            <div className="border-2 border-primary rounded-lg p-4 bg-primary/5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-lg">{selectedProvince.name}</h4>
                  <Badge className={`mt-1 ${getRiskLevel(selectedProvince.incidence).color}`}>
                    {getRiskLevel(selectedProvince.incidence).level}
                  </Badge>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setSelectedProvince(null)}
                >
                  ✕
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Kasus</p>
                  <p className="text-xl font-bold">{selectedProvince.cases.toLocaleString('id-ID')}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Insiden Rate</p>
                  <p className="text-xl font-bold">{selectedProvince.incidence}</p>
                  <p className="text-xs text-muted-foreground">per 100k</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Populasi</p>
                  <p className="text-xl font-bold">{(selectedProvince.population / 1000000).toFixed(1)}M</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Trend</p>
                  <div className="flex items-center gap-1">
                    {getTrendIcon(selectedProvince.trend)}
                    <span className={`text-xl font-bold ${getTrendColor(selectedProvince.trend)}`}>
                      {selectedProvince.trendPercentage > 0 ? '+' : ''}{selectedProvince.trendPercentage}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* List View */
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {provinceData
            .sort((a, b) => b.incidence - a.incidence)
            .map((province) => (
              <div
                key={province.id}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                onClick={() => setSelectedProvince(province)}
              >
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{ backgroundColor: province.color }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{province.name}</p>
                      <Badge variant="outline" className="text-xs">
                        {getRiskLevel(province.incidence).level}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {province.cases.toLocaleString('id-ID')} kasus • Insiden: {province.incidence}/100k
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getTrendIcon(province.trend)}
                  <span className={`text-sm font-semibold ${getTrendColor(province.trend)}`}>
                    {province.trendPercentage > 0 ? '+' : ''}{province.trendPercentage}%
                  </span>
                </div>
              </div>
            ))}
        </div>
      )}
    </Card>
  )
}

