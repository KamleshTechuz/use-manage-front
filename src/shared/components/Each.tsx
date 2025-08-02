import { Children, type ReactNode } from 'react'

type EachProps<T> = {
  of: T[]
  render: (item: T, index: number) => ReactNode
}

function Each<T>({ of, render }: EachProps<T>): ReactNode {
  return Children.toArray(of.map(render))
}

export default Each