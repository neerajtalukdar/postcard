import 'dotenv/config'
import { Worker, Queue } from 'bullmq'
import { getConnection, DELIVER_QUEUE, REGIONS_QUEUE } from './queue'
import { deliverPostcard } from './jobs/deliverPostcard'
import { updateRegions } from './jobs/updateRegions'

const connection = getConnection()

// Deliver postcard worker
const deliverWorker = new Worker(
  DELIVER_QUEUE,
  async (job) => {
    console.log(`[deliver] Processing postcard ${job.data.postcardId}`)
    await deliverPostcard(job.data.postcardId)
    console.log(`[deliver] Done: ${job.data.postcardId}`)
  },
  { connection }
)

deliverWorker.on('failed', (job, err) => {
  console.error(`[deliver] Job ${job?.id} failed:`, err.message)
})

// Daily region update — schedule as repeatable job.
// BullMQ deduplicates repeatable jobs by cron pattern, so calling add() on
// every restart is safe — it will not create duplicates for the same queue
// name + cron pattern combination.
const regionsQueue = new Queue(REGIONS_QUEUE, { connection })
regionsQueue.add('update-regions', {}, {
  repeat: { pattern: '0 6 * * *' }, // 6am UTC daily
})

const regionsWorker = new Worker(
  REGIONS_QUEUE,
  async () => {
    console.log('[regions] Updating current_region for in-transit postcards...')
    await updateRegions()
    console.log('[regions] Done')
  },
  { connection }
)

regionsWorker.on('failed', (job, err) => {
  console.error(`[regions] Job ${job?.id} failed:`, err.message)
})

console.log('Worker started. Listening for jobs...')
