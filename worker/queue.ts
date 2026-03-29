import IORedis from 'ioredis'

export const DELIVER_QUEUE = 'deliver-postcard'
export const REGIONS_QUEUE = 'update-regions'

let _connection: IORedis | null = null

export function getConnection(): IORedis {
  if (!_connection) {
    _connection = new IORedis(process.env.REDIS_URL!, { maxRetriesPerRequest: null })
  }
  return _connection
}
