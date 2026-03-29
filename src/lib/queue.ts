import { Queue } from 'bullmq'
import IORedis from 'ioredis'

let connection: IORedis | null = null

export function getRedisConnection(): IORedis {
  if (!connection) {
    connection = new IORedis(process.env.REDIS_URL!, { maxRetriesPerRequest: null })
  }
  return connection
}

export const DELIVER_QUEUE = 'deliver-postcard'
export const REGIONS_QUEUE = 'update-regions'

export function getDeliverQueue() {
  return new Queue(DELIVER_QUEUE, { connection: getRedisConnection() })
}
