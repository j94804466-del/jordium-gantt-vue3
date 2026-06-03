import type { Task } from '../classes/Task'

export type DependencyLineState = 'normal' | 'highlighted' | 'hovered' | 'faded'

export interface DependencyLineStyle {
  strokeColor?: string
  arrowColor?: string
  lineWidth?: number
  lineDash?: number[]
  opacity?: number
}

export interface DependencyLineStyleContext {
  sourceTask: Task
  targetTask: Task
  state: DependencyLineState
}

export type DependencyLineStyleResolver = (
  context: DependencyLineStyleContext
) => DependencyLineStyle | undefined
