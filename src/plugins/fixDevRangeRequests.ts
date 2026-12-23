import type { Plugin } from 'payload'

/**
 * In development, @payloadcms/storage-r2 answers range requests with a 206 status
 * but sends the whole file, which breaks video playback. This trims the body to the
 * range announced in Content-Range. Production already returns the correct range.
 *
 * Must be registered after r2Storage so that its file handlers exist.
 */
export const fixDevRangeRequests: Plugin = (config) => {
  if (process.env.NODE_ENV !== 'development') return config

  return {
    ...config,
    collections: config.collections?.map((collection) => {
      const { upload } = collection
      if (typeof upload !== 'object' || !upload.handlers?.length) return collection

      return {
        ...collection,
        upload: {
          ...upload,
          handlers: upload.handlers.map((handler): typeof handler => async (req, args) => {
            const response = await handler(req, args)
            // Payload falls through to the next handler when this is not a Response.
            return response instanceof Response ? trimToRange(response) : (undefined as never)
          }),
        },
      }
    }),
  }
}

async function trimToRange(response: Response): Promise<Response> {
  const match = response.headers.get('Content-Range')?.match(/^bytes (\d+)-(\d+)\//)
  if (response.status !== 206 || !match) return response

  const start = Number(match[1])
  const end = Number(match[2])
  const body = await response.arrayBuffer()
  const isFullFile = body.byteLength > end - start + 1

  return new Response(isFullFile ? body.slice(start, end + 1) : body, {
    headers: response.headers,
    status: response.status,
  })
}
