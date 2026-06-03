import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const outFile = resolve(process.cwd(), 'npm-package/dist/index.d.ts')

const content = `export interface Task {
  id: number
  name: string
  predecessor?: number[]
  assignee?: string | string[]
  assigneeName?: string
  avatar?: string | string[]
  startDate?: string
  endDate?: string
  actualStartDate?: string
  actualEndDate?: string
  progress?: number
  estimatedHours?: number
  actualHours?: number
  parentId?: number
  children?: Task[]
  collapsed?: boolean
  isParent?: boolean
  type?: string
  description?: string
  icon?: string
  level?: number
  isTimerRunning?: boolean
  timerStartTime?: number
  timerEndTime?: number
  timerStartDesc?: string
  timerElapsedTime?: number
  isEditable?: boolean
  barColor?: string
  resources?: Resource[]
  [key: string]: unknown
}

export interface Resource {
  id: string | number
  name: string
  avatar?: string
  tasks?: Task[]
  [key: string]: unknown
}

export type TimelineScale = 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'

export interface TimelineScaleConfig {
  cellWidth?: number
  columnWidth?: number
  minColumnWidth?: number
  maxColumnWidth?: number
  buffer?: number
  headerFormatter?: (date: Date) => string
}

export interface TaskBarConfig {
  showAvatar?: boolean
  showTitle?: boolean
  showProgress?: boolean
  dragThreshold?: number
  resizeHandleWidth?: number
  enableDragDelay?: boolean
  dragDelayTime?: number
}

export interface TaskListConfig {
  defaultWidth?: number | string
  minWidth?: number | string
  maxWidth?: number | string
  showAllColumns?: boolean
}

export interface ResourceListConfig {
  defaultWidth?: number | string
  minWidth?: number | string
  maxWidth?: number | string
  showAllColumns?: boolean
}

export type TaskListColumnType =
  | 'name'
  | 'predecessor'
  | 'assignee'
  | 'startDate'
  | 'endDate'
  | 'estimatedHours'
  | 'actualHours'
  | 'progress'
  | string

export type ResourceListColumnType = string
export type ColumnFormatter = (value: unknown, row: Task, index: number) => string
export type ResourceColumnFormatter = (value: unknown, row: Resource, index: number) => string

export interface TaskListColumnConfig {
  key: TaskListColumnType
  label?: string
  visible?: boolean
  width?: number | string
  formatter?: ColumnFormatter
}

export interface ResourceListColumnConfig {
  key: ResourceListColumnType
  label?: string
  visible?: boolean
  width?: number | string
  formatter?: ResourceColumnFormatter
}

export interface ToolbarConfig {
  showAddTask?: boolean
  showAddMilestone?: boolean
  showTodayLocate?: boolean
  showExportCsv?: boolean
  showExportPdf?: boolean
  showLanguage?: boolean
  showTheme?: boolean
  showFullscreen?: boolean
  showTimeScale?: boolean
  showExpandCollapse?: boolean
  showViewMode?: boolean
}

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

export const TimelineScale: {
  HOUR: 'hour'
  DAY: 'day'
  WEEK: 'week'
  MONTH: 'month'
  QUARTER: 'quarter'
  YEAR: 'year'
}

export const GanttChart: any
export const TaskList: any
export const TaskListColumn: any
export const TaskListContextMenu: any
export const Timeline: any
export const TaskBar: any
export const TaskBarContextMenu: any
export const TaskDrawer: any
export const MilestonePoint: any
export const MilestoneDialog: any
export const TaskRow: any
export function createResource(...args: unknown[]): Resource
export function useMessage(): unknown
export function useI18n(): unknown
declare const plugin: { install: (app: unknown) => void }
export default plugin
`

await mkdir(dirname(outFile), { recursive: true })
await writeFile(outFile, content, 'utf8')
