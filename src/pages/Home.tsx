import type React from 'react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
	Bell,
	CheckCircle2,
	CheckSquare,
	ChevronDown,
	ChevronRight,
	Circle,
	FileText,
	Filter,
	Flag,
	HelpCircle,
	Inbox,
	LayoutDashboard,
	MoreHorizontal,
	MoreVertical,
	Palette,
	Plus,
	Search,
	Settings,
	Share2,
	Users,
	Workflow,
} from 'lucide-react';
import { useState } from 'react';

export default function AutomateProDashboard() {
	const [selectedProject, setSelectedProject] = useState(
		'Adrian Bert - CRM Dashboard'
	);

	return (
		<div className='flex h-screen overflow-hidden bg-gray-50'>
			{/* Main Container */}
			<div className='flex w-full'>
				{/* Sidebar */}
				<aside className='w-64 bg-white border-r border-gray-200 flex flex-col h-[calc(100vh-40px)]'>
					{/* Logo & Workspace */}
					<div className='p-4 border-b border-gray-200'>
						<div className='flex items-center gap-2 mb-4'>
							<div className='w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center'>
								<Workflow className='w-5 h-5 text-white' />
							</div>
							<span className='font-semibold text-gray-900'>AutomatePro</span>
						</div>
						<button className='w-full flex items-center justify-between px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg text-sm'>
							<div className='flex items-center gap-2'>
								<CheckSquare className='w-4 h-4 text-blue-600' />
								<span className='text-gray-900'>Keiloto Studio</span>
							</div>
							<ChevronDown className='w-4 h-4 text-gray-600' />
						</button>
					</div>

					{/* Navigation */}
					<nav className='flex-1 overflow-y-auto p-3'>
						<div className='space-y-1 mb-4'>
							<NavItem
								icon={<LayoutDashboard className='w-4 h-4' />}
								label='Dashboard'
							/>
							<NavItem icon={<Inbox className='w-4 h-4' />} label='Inbox' />
							<NavItem icon={<Users className='w-4 h-4' />} label='Teams' />
							<NavItem
								icon={<FileText className='w-4 h-4' />}
								label='Assigned to me'
							/>
							<NavItem
								icon={<FileText className='w-4 h-4' />}
								label='Created by me'
							/>
						</div>

						{/* Favorites */}
						<div className='mb-4'>
							<div className='flex items-center justify-between px-2 py-1 text-xs font-medium text-gray-600'>
								<div className='flex items-center gap-1'>
									<ChevronDown className='w-3 h-3' />
									<span>Favorites</span>
								</div>
								<div className='flex gap-1'>
									<MoreHorizontal className='w-3 h-3' />
									<Plus className='w-3 h-3' />
								</div>
							</div>
						</div>

						{/* Projects */}
						<div>
							<div className='flex items-center justify-between px-2 py-1 text-xs font-medium text-gray-600 mb-1'>
								<div className='flex items-center gap-1'>
									<ChevronDown className='w-3 h-3' />
									<span>Projects</span>
								</div>
								<div className='flex gap-1'>
									<MoreHorizontal className='w-3 h-3' />
									<Plus className='w-3 h-3' />
								</div>
							</div>
							<div className='space-y-1'>
								<ProjectItem icon='📊' label='Adrian Bert - CRM Da...' active />
								<ProjectItem icon='🔒' label='Trust - SaaS Dashbo...' />
								<ProjectItem icon='⚡' label='Pertamina Project' />
								<ProjectItem icon='🦅' label='Garuda Project' />
							</div>
							<button className='flex items-center gap-2 px-2 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md w-full mt-1'>
								<Plus className='w-4 h-4' />
								<span>New</span>
							</button>
						</div>
					</nav>

					{/* Bottom Section */}
					<div className='border-t border-gray-200 p-3 space-y-1'>
						<NavItem icon={<Settings className='w-4 h-4' />} label='Settings' />
						<NavItem
							icon={<HelpCircle className='w-4 h-4' />}
							label='Help Center'
						/>
						<div className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md cursor-pointer mt-2'>
							<Avatar className='w-8 h-8'>
								<AvatarFallback className='bg-purple-500 text-white text-xs'>
									DR
								</AvatarFallback>
							</Avatar>
							<div className='flex-1 min-w-0'>
								<div className='text-sm font-medium text-gray-900'>
									Darlene Robertson
								</div>
								<div className='text-xs text-gray-500 truncate'>
									darlene@mail.com
								</div>
							</div>
							<MoreHorizontal className='w-4 h-4 text-gray-400' />
						</div>
					</div>
				</aside>

				{/* Main Content */}
				<main className='flex-1 flex flex-col overflow-hidden h-[calc(100vh-40px)]'>
					{/* Header */}
					<header className='bg-white border-b border-gray-200 px-6 py-3 pb-5'>
						<div className='flex items-center justify-between mb-3'>
							<div className='flex items-center gap-2 text-sm text-gray-600'>
								<span>Projects</span>
								<ChevronRight className='w-4 h-4' />
								<span className='text-gray-900 font-medium'>
									Adrian Bert - CRM Dashboard
								</span>
								<MoreHorizontal className='w-4 h-4' />
							</div>
							<div className='flex items-center gap-2'>
								<div className='relative'>
									<Bell className='w-5 h-5 text-gray-600' />
									<div className='absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center'>
										1
									</div>
								</div>
								<Button
									variant='outline'
									size='sm'
									className='gap-2 bg-transparent'
								>
									<Share2 className='w-4 h-4' />
									Share
								</Button>
							</div>
						</div>

						{/* Tabs */}
						<div className='flex items-center gap-4'>
							<div className='flex items-center gap-2'>
								<TabButton
									icon={<LayoutDashboard className='w-4 h-4' />}
									label='Spreadsheet'
									active
								/>
								<TabButton
									icon={<Palette className='w-4 h-4' />}
									label='Timeline'
								/>
								<TabButton
									icon={<Palette className='w-4 h-4' />}
									label='Calendar'
								/>
								<TabButton
									icon={<Palette className='w-4 h-4' />}
									label='Board'
								/>
								<Button variant='ghost' size='sm' className='h-8 w-8 p-0'>
									<Plus className='w-4 h-4' />
								</Button>
							</div>
							<div className='flex-1' />
							<div className='flex items-center gap-2'>
								<div className='relative'>
									<Search className='absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400' />
									<Input
										placeholder='Search task...'
										className='pl-8 h-8 w-64 text-sm'
									/>
								</div>
								<Button
									variant='outline'
									size='sm'
									className='h-8 gap-2 bg-transparent'
								>
									<Filter className='w-4 h-4' />
									Filter
								</Button>
								<Button variant='ghost' size='sm' className='h-8 w-8 p-0'>
									<MoreHorizontal className='w-4 h-4' />
								</Button>
							</div>
						</div>
					</header>

					{/* Content Area */}
					<div className='flex-1 overflow-y-auto bg-gray-50 p-6'>
						{/* In Progress Section */}
						<div className='bg-white rounded-lg border border-gray-200 mb-6'>
							<div className='p-4 border-b border-gray-200'>
								<div className='flex items-center gap-2'>
									<Badge
										variant='secondary'
										className='bg-yellow-100 text-yellow-800 border-yellow-200'
									>
										<Circle className='w-3 h-3 fill-yellow-500 mr-1' />
										In Progress
									</Badge>
									<MoreHorizontal className='w-4 h-4 text-gray-400' />
									<Badge variant='outline' className='rounded-full'>
										2
									</Badge>
								</div>
							</div>

							{/* Table */}
							<div className='overflow-x-auto'>
								<table className='w-full'>
									<thead>
										<tr className='border-b border-gray-200 bg-gray-50'>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3 w-8'>
												<Plus className='w-4 h-4' />
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Task
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Description
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Assignee
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Due Date
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Priority
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Progress
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Create
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3 w-8'>
												<Plus className='w-4 h-4' />
											</th>
										</tr>
									</thead>
									<tbody>
										<TaskRow
											indent={0}
											hasCheckbox={false}
											task='Wireframing'
											badge='3'
											description='-'
											assignees={['P', 'L', 'M']}
											dueDate='February 12, 2024'
											priority='Urgent'
											progress={85}
											hasExpand
										/>
										<TaskRow
											indent={1}
											checked
											task='Dashboard'
											description='Create wireframe for Dashboard page'
											assignees={['P', 'L']}
											dueDate='February 12, 2024'
											priority='Urgent'
											progress={95}
										/>
										<TaskRow
											indent={1}
											checked
											task='Analytics'
											description='Create wireframe for analytics page'
											assignees={['P', 'L', 'M']}
											dueDate='February 12, 2024'
											priority='Urgent'
											progress={100}
										/>
										<TaskRow
											indent={1}
											hasCheckbox
											task='Messages'
											description='Create wireframe for messages page'
											assignees={['P', 'L']}
											dueDate='February 12, 2024'
											priority='Normal'
											progress={34}
										/>
										<TaskRow
											indent={0}
											hasCheckbox={false}
											task='Hi-Fi Design'
											badge='3'
											description='Create hi-fi design 3 main screen'
											assignees={['P', 'L', 'M', 'A']}
											dueDate='February 14, 2024'
											priority='Low'
											progress={20}
											hasExpand
										/>
										<TaskRow
											indent={1}
											hasCheckbox
											task='Dashboard'
											badge='2'
											description='Create hi-fi a design Onboarding step by step.'
											assignees={['P', 'L', 'M']}
											dueDate='February 14, 2024'
											priority='Low'
											progress={20}
										/>
										<TaskRow
											indent={1}
											hasCheckbox
											task='Analytics'
											badge='8'
											description='Create hi-fi a design a login screen step by step.'
											assignees={['P', 'L']}
											dueDate='February 14, 2024'
											priority='Low'
											progress={20}
										/>
										<TaskRow
											indent={1}
											hasCheckbox
											task='Messages'
											badge='1'
											description='Create hi-fi a design a sign up screen step by step.'
											assignees={['P', 'L']}
											dueDate='February 14, 2024'
											priority='Low'
											progress={20}
										/>
									</tbody>
								</table>
							</div>

							<div className='p-4'>
								<button className='flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900'>
									<Plus className='w-4 h-4' />
									Add task
								</button>
							</div>
						</div>

						{/* Ready to check by PM Section */}
						<div className='bg-white rounded-lg border border-gray-200'>
							<div className='p-4 border-b border-gray-200'>
								<div className='flex items-center gap-2'>
									<Badge
										variant='secondary'
										className='bg-purple-100 text-purple-800 border-purple-200'
									>
										<Circle className='w-3 h-3 fill-purple-500 mr-1' />
										Ready to check by PM
									</Badge>
									<MoreHorizontal className='w-4 h-4 text-gray-400' />
									<Badge variant='outline' className='rounded-full'>
										2
									</Badge>
								</div>
							</div>

							{/* Table */}
							<div className='overflow-x-auto'>
								<table className='w-full'>
									<thead>
										<tr className='border-b border-gray-200 bg-gray-50'>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3 w-8'>
												<Plus className='w-4 h-4' />
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Task
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Description
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Assignee
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Due Date
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Priority
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Progress
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3'>
												Crea
											</th>
											<th className='text-left text-xs font-medium text-gray-600 px-4 py-3 w-8'>
												<Plus className='w-4 h-4' />
											</th>
										</tr>
									</thead>
									<tbody>
										<TaskRow
											indent={0}
											hasCheckbox={false}
											checked
											task='Wireframing'
											badge='3'
											description='-'
											assignees={['P', 'L', 'M']}
											dueDate='February 8, 2024'
											priority='Urgent'
											progress={100}
											hasExpand
										/>
										<TaskRow
											indent={1}
											checked
											task='Onboarding'
											badge='2'
											description='-'
											assignees={['P', 'L']}
											dueDate='February 8, 2024'
											priority='Urgent'
											progress={95}
										/>
										<TaskRow
											indent={1}
											checked
											task='Login Screen'
											description='-'
											assignees={['P', 'L', 'M']}
											dueDate='February 8, 2024'
											priority='Urgent'
											progress={100}
										/>
										<TaskRow
											indent={1}
											checked
											task='Sign Up Screen'
											badge='1'
											description='-'
											assignees={['P', 'L']}
											dueDate='February 8, 2024'
											priority='Normal'
											progress={95}
										/>
										<TaskRow
											indent={0}
											hasCheckbox={false}
											checked
											task='Hi-Fi Design'
											badge='3'
											description='-'
											assignees={['P', 'L']}
											dueDate='February 8, 2024'
											priority='Low'
											progress={100}
											hasExpand
										/>
										<TaskRow
											indent={1}
											checked
											task='Onboarding'
											badge='2'
											description='Create hi-fi a design Onboarding step by step.'
											assignees={['P', 'L']}
											dueDate='February 8, 2024'
											priority='Low'
											progress={100}
										/>
										<TaskRow
											indent={1}
											checked
											task='Login Screen'
											description='Create hi-fi a design a login screen step by step.'
											assignees={['P', 'L']}
											dueDate='February 8, 2024'
											priority='Low'
											progress={100}
										/>
										<TaskRow
											indent={1}
											checked
											task='Sign Up Screen'
											badge='1'
											description='Create hi-fi a design a sign up screen step by step.'
											assignees={['P', 'L']}
											dueDate='February 8, 2024'
											priority='Low'
											progress={100}
										/>
									</tbody>
								</table>
							</div>

							<div className='p-4'>
								<button className='flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900'>
									<Plus className='w-4 h-4' />
									Add task
								</button>
							</div>
						</div>
					</div>
				</main>
			</div>
		</div>
	);
}

function NavItem({ icon, label }: { icon: React.ReactNode; label: string }) {
	return (
		<button className='flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-md w-full'>
			{icon}
			<span>{label}</span>
		</button>
	);
}

function ProjectItem({
	icon,
	label,
	active,
}: {
	icon: string;
	label: string;
	active?: boolean;
}) {
	return (
		<button
			className={`flex items-center gap-2 px-2 py-1.5 text-sm rounded-md w-full ${
				active ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-100'
			}`}
		>
			<span>{icon}</span>
			<span className='truncate'>{label}</span>
		</button>
	);
}

function TabButton({
	icon,
	label,
	active,
}: {
	icon: React.ReactNode;
	label: string;
	active?: boolean;
}) {
	return (
		<button
			className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded-md ${
				active
					? 'bg-purple-100 text-purple-700 border border-purple-200'
					: 'text-gray-600 hover:bg-gray-100'
			}`}
		>
			{icon}
			<span>{label}</span>
		</button>
	);
}

interface TaskRowProps {
	indent?: number;
	hasCheckbox?: boolean;
	checked?: boolean;
	task: string;
	badge?: string;
	description?: string;
	assignees: string[];
	dueDate: string;
	priority: 'Urgent' | 'Normal' | 'Low';
	progress: number;
	hasExpand?: boolean;
}

function TaskRow({
	indent = 0,
	hasCheckbox = true,
	checked = false,
	task,
	badge,
	description,
	assignees,
	dueDate,
	priority,
	progress,
	hasExpand,
}: TaskRowProps) {
	const colors = [
		'bg-purple-500',
		'bg-orange-500',
		'bg-green-500',
		'bg-blue-500',
		'bg-pink-500',
	];

	const priorityConfig = {
		Urgent: { color: 'text-red-600', icon: <Flag className='w-3 h-3' /> },
		Normal: { color: 'text-cyan-600', icon: <Flag className='w-3 h-3' /> },
		Low: { color: 'text-gray-600', icon: <Flag className='w-3 h-3' /> },
	};

	return (
		<tr className='border-b border-gray-100 hover:bg-gray-50 group'>
			<td className='px-4 py-3'>
				{hasExpand && <ChevronDown className='w-4 h-4 text-gray-400' />}
			</td>
			<td
				className='px-4 py-3'
				style={{ paddingLeft: `${16 + indent * 24}px` }}
			>
				<div className='flex items-center gap-2'>
					{hasCheckbox &&
						(checked ? (
							<CheckSquare className='w-4 h-4 text-purple-600' />
						) : (
							<Checkbox className='w-4 h-4' />
						))}
					<span className='text-sm font-medium text-gray-900'>{task}</span>
					{badge && (
						<Badge
							variant='outline'
							className='text-xs rounded-full px-1.5 py-0'
						>
							{badge}
						</Badge>
					)}
				</div>
			</td>
			<td className='px-4 py-3'>
				<span className='text-sm text-gray-600'>{description}</span>
			</td>
			<td className='px-4 py-3'>
				<div className='flex -space-x-2'>
					{assignees.map((assignee, i) => (
						<Avatar key={i} className='w-6 h-6 border-2 border-white'>
							<AvatarFallback
								className={`${colors[i % colors.length]} text-white text-xs`}
							>
								{assignee}
							</AvatarFallback>
						</Avatar>
					))}
				</div>
			</td>
			<td className='px-4 py-3'>
				<span className='text-sm text-gray-600'>{dueDate}</span>
			</td>
			<td className='px-4 py-3'>
				<div
					className={`flex items-center gap-1 text-xs ${priorityConfig[priority].color}`}
				>
					{priorityConfig[priority].icon}
					<span>{priority}</span>
				</div>
			</td>
			<td className='px-4 py-3'>
				<div className='flex items-center gap-2'>
					<Progress value={progress} className='h-2 w-24' />
					<span className='text-xs text-gray-600 w-10'>{progress}%</span>
				</div>
			</td>
			<td className='px-4 py-3'>
				<div className='flex items-center justify-center w-6 h-6 bg-blue-600 rounded text-white text-xs'>
					<CheckCircle2 className='w-4 h-4' />
				</div>
			</td>
			<td className='px-4 py-3'>
				<Button
					variant='ghost'
					size='sm'
					className='h-6 w-6 p-0 opacity-0 group-hover:opacity-100'
				>
					<MoreVertical className='w-4 h-4' />
				</Button>
			</td>
		</tr>
	);
}
