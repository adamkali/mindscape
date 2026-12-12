import { type Component, For, Show } from 'solid-js';
import { FEATURES } from '@/config/features';
import { useView } from '@/contexts/ViewContext';
import { AgendaIcon, WidgetIcon } from './icons';

/**
 * Bottom tab bar for phones (hidden from `md` up). It drives the same
 * homepage-mode / active-view state as the desktop header toggles, so there is
 * no separate mobile state: Folders = 'tree' mode; Widgets/Agenda = 'normal'
 * mode with the matching active view.
 */
export const MobileTabBar: Component = () => {
	const view = useView();

	const tabs = () => [
		{
			id: 'folders',
			label: 'Folders',
			icon: <span aria-hidden="true">📁</span>,
			active: view.homepageMode() === 'tree',
			select: () => view.setHomepageMode('tree'),
		},
		{
			id: 'widgets',
			label: 'Widgets',
			icon: <WidgetIcon class="text-base" />,
			active:
				view.homepageMode() === 'normal' && view.activeView() === 'widgets',
			select: () => {
				view.setHomepageMode('normal');
				view.setActiveView('widgets');
			},
		},
		...(FEATURES.tasks
			? [
					{
						id: 'agenda',
						label: 'Agenda',
						icon: <AgendaIcon class="text-base" />,
						active:
							view.homepageMode() === 'normal' &&
							view.activeView() === 'agenda',
						select: () => {
							view.setHomepageMode('normal');
							view.setActiveView('agenda');
						},
					},
				]
			: []),
	];

	return (
		<nav
			aria-label="Sections"
			class="md:hidden flex-shrink-0 flex border-t border-white/20 bg-glass-bg-strong backdrop-blur-lg pb-[env(safe-area-inset-bottom)] dark:border-slate-700/50"
		>
			<For each={tabs()}>
				{(tab) => (
					<button
						type="button"
						onClick={tab.select}
						aria-current={tab.active ? 'page' : undefined}
						class={`flex-1 min-h-14 flex flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors ${
							tab.active
								? 'text-foreground bg-glass-bg-hover'
								: 'text-foreground/50'
						}`}
					>
						<Show when={tab.icon}>{tab.icon}</Show>
						{tab.label}
					</button>
				)}
			</For>
		</nav>
	);
};
