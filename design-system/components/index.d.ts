import type * as React from 'react';
type IconName = 'check'|'x'|'chevron-down'|'chevron-left'|'chevron-right'|'upload'|'file'|'info'|'alert'|'check-circle'|'trash'|'calendar'|'user'|'search'|'sort'|'arrow-up'|'arrow-down'|'trend-up'|'trend-down'|'lock'|'plus'|'note'|'home'|'users'|'briefcase'|'settings'|'logout'|'help'|'filter'|'more'|'bell'|'mail'|'phone'|'clock'|'dollar'|'chart'|'grid'|'scale'|'shield'|'message'|'external'|'arrow-right';
export interface IconProps { name: IconName; size?: number; label?: string; className?: string }
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary'|'secondary'|'outline'|'ghost'|'destructive'|'destructive-outline'|'link'; size?: 'sm'|'md'|'lg'; icon?: IconName; iconEnd?: IconName; iconOnly?: boolean; loading?: boolean }
export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: string; hint?: string; error?: string; optional?: boolean; prefix?: React.ReactNode; suffix?: React.ReactNode; multiline?: boolean }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> { label?: string; hint?: string; error?: string; optional?: boolean; placeholder?: string; options: Array<string | { value: string; label: string }> }
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> { label: React.ReactNode; description?: string }
export interface RadioCardOption { value: string; label: string; description?: string; badge?: string; badgeTone?: BadgeProps['tone']; extra?: React.ReactNode }
export interface RadioCardGroupProps { legend?: string; name?: string; options: RadioCardOption[]; value?: string; defaultValue?: string; onChange?: (value: string) => void }
export interface BadgeProps { tone?: 'neutral'|'info'|'success'|'warning'|'danger'|'violet'|'teal'|'outline'; dot?: boolean; children?: React.ReactNode }
export interface StatusBadgeProps { status: 'new'|'outreach'|'acquisition'|'acquired'|'recovery'|'recovered'|'disqualified'|'under-review'|'not-started'|'in-progress'|'completed'|'not-applicable'|'overdue'|'locked'; label?: string }
export interface CardProps { title?: string; description?: string; actions?: React.ReactNode; footer?: React.ReactNode; children?: React.ReactNode }
export interface DetailListProps { items: Array<{ label: string; value: React.ReactNode }> }
export interface TabsProps { label: string; items: Array<{ id: string; label: string; count?: React.ReactNode; icon?: IconName; panelId?: string }>; value?: string; defaultValue?: string; onChange?: (id: string) => void }
export interface DataTableColumn<T> { key: string; header: string; sortable?: boolean; numeric?: boolean; render?: (row: T) => React.ReactNode }
export interface DataTableProps<T = any> { caption: string; columns: DataTableColumn<T>[]; rows: T[]; defaultSort?: { key: string; dir: 'asc'|'desc' } }
export interface DialogProps { title: string; description?: string; open?: boolean; alert?: boolean; fixed?: boolean; width?: number; onClose?: () => void; footer?: React.ReactNode; children?: React.ReactNode }
export interface ToastProps { tone?: 'success'|'error'|'info'; actionLabel?: string; onAction?: () => void; onClose?: () => void; children: React.ReactNode }
export interface AlertProps { tone?: 'info'|'success'|'warning'|'danger'; title?: string; children?: React.ReactNode }
export interface StepperProps { steps: string[]; current: number; label?: string }
export interface LifecycleProps { stages: string[]; current: number; label?: string }
export interface AvatarProps { name: string; role?: string; size?: 'sm'|'md'|'lg'; showName?: boolean }
export interface OtpInputProps { length?: number; label?: string; error?: boolean; onChange?: (code: string) => void }
export interface FileUploadProps { label?: string; optional?: boolean; accept?: string; hint?: string; defaultFiles?: Array<{ name: string; size: number }>; onChange?: (files: Array<{ name: string; size: number }>) => void }
export interface StatCardProps { label: string; value: React.ReactNode; delta?: number; period?: string; invert?: boolean; icon?: IconName; tone?: 'info'|'success'|'warning'|'violet' }
export interface TaskItemProps { number: number; title: string; status?: StatusBadgeProps['status']; assignee?: string; due?: string; overdue?: boolean; current?: boolean; description?: string; actions?: React.ReactNode; open?: boolean; defaultOpen?: boolean; onToggle?: (open: boolean) => void; onAssign?: () => void; onDue?: () => void; children?: React.ReactNode }
export interface PaginationProps { total: number; pageSize?: number; page?: number; onChange?: (page: number) => void }
export declare function Icon(p: IconProps): React.ReactElement;
export declare function Button(p: ButtonProps): React.ReactElement;
export declare function Field(p: FieldProps): React.ReactElement;
export declare function Select(p: SelectProps): React.ReactElement;
export declare function Checkbox(p: CheckboxProps): React.ReactElement;
export declare function RadioCardGroup(p: RadioCardGroupProps): React.ReactElement;
export declare function Badge(p: BadgeProps): React.ReactElement;
export declare function StatusBadge(p: StatusBadgeProps): React.ReactElement;
export declare function Card(p: CardProps): React.ReactElement;
export declare function DetailList(p: DetailListProps): React.ReactElement;
export declare function Tabs(p: TabsProps): React.ReactElement;
export declare function DataTable<T>(p: DataTableProps<T>): React.ReactElement;
export declare function Dialog(p: DialogProps): React.ReactElement | null;
export declare function Toast(p: ToastProps): React.ReactElement;
export declare function Alert(p: AlertProps): React.ReactElement;
export declare function Stepper(p: StepperProps): React.ReactElement;
export declare function Lifecycle(p: LifecycleProps): React.ReactElement;
export declare function Avatar(p: AvatarProps): React.ReactElement;
export declare function OtpInput(p: OtpInputProps): React.ReactElement;
export declare function FileUpload(p: FileUploadProps): React.ReactElement;
export declare function StatCard(p: StatCardProps): React.ReactElement;
export declare function TaskItem(p: TaskItemProps): React.ReactElement;
export declare function Pagination(p: PaginationProps): React.ReactElement;
export interface SideNavItem { id: string; label: string; icon?: IconName; count?: number; href?: string }
export interface SideNavProps { groups: Array<{ label?: string; items: SideNavItem[] }>; active?: string; onNavigate?: (id: string) => void; brand?: React.ReactNode; search?: boolean; footer?: React.ReactNode; user?: { name: string; email?: string; role?: string }; onLogout?: () => void; label?: string; className?: string }
export interface DrawerProps { open?: boolean; onClose?: () => void; title: React.ReactNode; eyebrow?: React.ReactNode; badge?: React.ReactNode; description?: string; footer?: React.ReactNode; width?: number | string; fixed?: boolean; children?: React.ReactNode }
export interface DrawerSectionProps { title: string; action?: React.ReactNode; children?: React.ReactNode }
export interface TimelineItem { title: React.ReactNode; time?: string; description?: React.ReactNode; status?: 'done'|'current'|'upcoming' }
export interface TimelineProps { items: TimelineItem[]; compact?: boolean; label?: string; className?: string }
export interface ProgressRingProps { value: number; size?: number; stroke?: number; label?: string; showValue?: boolean }
export interface OnboardingStep { title: string; description?: string; status?: 'done'|'current'|'todo'; action?: { label: string; onClick?: () => void; disabled?: boolean }; meta?: string; doneLabel?: string }
export interface OnboardingChecklistProps { title?: string; description?: string; steps: OnboardingStep[]; className?: string }
export declare function SideNav(p: SideNavProps): React.ReactElement;
export declare function Drawer(p: DrawerProps): React.ReactElement | null;
export declare function DrawerSection(p: DrawerSectionProps): React.ReactElement;
export declare function Timeline(p: TimelineProps): React.ReactElement;
export declare function ProgressRing(p: ProgressRingProps): React.ReactElement;
export declare function OnboardingChecklist(p: OnboardingChecklistProps): React.ReactElement;
