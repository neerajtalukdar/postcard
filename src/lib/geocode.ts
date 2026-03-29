const GEOCODING_BASE = 'https://maps.googleapis.com/maps/api/geocode/json'

interface GeoResult {
  lat: number
  lng: number
  city: string | null
  country: string | null
  formattedAddress: string
}

export async function geocodeAddress(address: string): Promise<GeoResult | null> {
  const url = `${GEOCODING_BASE}?address=${encodeURIComponent(address)}&key=${process.env.GOOGLE_GEOCODING_API_KEY}`
  const res = await fetch(url)
  const data = await res.json()

  if (data.status !== 'OK' || !data.results.length) return null

  const result = data.results[0]
  const loc = result.geometry.location

  return {
    lat: loc.lat,
    lng: loc.lng,
    city: extractComponent(result.address_components, 'locality') ??
          extractComponent(result.address_components, 'administrative_area_level_1'),
    country: extractComponent(result.address_components, 'country'),
    formattedAddress: result.formatted_address,
  }
}

export async function reverseGeocode(lat: number, lng: number): Promise<{ city: string | null; country: string | null; region: string | null }> {
  const url = `${GEOCODING_BASE}?latlng=${lat},${lng}&key=${process.env.GOOGLE_GEOCODING_API_KEY}`
  const res = await fetch(url)
  const data = await res.json()

  if (data.status !== 'OK' || !data.results.length) return { city: null, country: null, region: null }

  const result = data.results[0]
  return {
    city: extractComponent(result.address_components, 'locality'),
    country: extractComponent(result.address_components, 'country'),
    region: extractComponent(result.address_components, 'administrative_area_level_1'),
  }
}

interface AddressComponent {
  types: string[]
  long_name: string
}

function extractComponent(components: AddressComponent[], type: string): string | null {
  return components.find((c) => c.types.includes(type))?.long_name ?? null
}
