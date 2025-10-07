interface BaseMapProps {
  width?: string | number
  height?: string | number
  zoom?: number
}

interface GoogleMapProps extends BaseMapProps {
  apiKey: string
  center?: { lat: number, lng: number }
  mapTypeId?: 'roadmap' | 'satellite' | 'hybrid' | 'terrain'
  disableDefaultUI?: boolean
  fullscreenControl?: boolean
  gestureHandling?: 'cooperative' | 'greedy' | 'none' | 'auto'
  zoomControl?: boolean
  styles?: string
}

export interface MapLibreProps extends BaseMapProps {
  style?: string | object
  center?: [number, number]
  bearing?: number
  pitch?: number
  interactive?: boolean
  scrollZoom?: boolean
  boxZoom?: boolean
  dragRotate?: boolean
  keyboard?: boolean
  renderWorldCopies?: boolean
  bounds?: [number, number, number, number]
}

export type MapProps = GoogleMapProps | MapLibreProps
