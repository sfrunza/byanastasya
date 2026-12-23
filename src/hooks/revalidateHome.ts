import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'
import { revalidatePath } from 'next/cache'

const revalidate = () => {
  revalidatePath('/')
}

export const revalidateHomeAfterChange: CollectionAfterChangeHook = ({
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    revalidate()
  }
}

export const revalidateHomeAfterDelete: CollectionAfterDeleteHook = ({
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    revalidate()
  }
}

export const revalidateHomeGlobal: GlobalAfterChangeHook = ({ req: { context } }) => {
  if (!context.disableRevalidate) {
    revalidate()
  }
}