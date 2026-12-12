import { createMemo, For, Show } from 'solid-js';
import { useKeyboardNav } from '@/contexts/KeyboardNavContext';
import { useTree } from '@/contexts/TreeContext';

/**
 * "Move to…" folder picker — the touch alternative to drag-and-drop.
 * Opened via `tree.requestMove(id)`. Lists the folders currently loaded in the
 * tree (expand a folder to make its subfolders available).
 */
export default function MoveToModal() {
	const tree = useTree();
	const nav = useKeyboardNav();

	const source = createMemo(() => {
		const id = tree.moveRequestId();
		return id ? nav.getNodes().find((n) => n.id === id) : undefined;
	});

	// Candidate destinations: loaded folders, minus the source and anything
	// inside it (moving a folder into its own subtree is invalid).
	const destinations = createMemo(() => {
		const src = source();
		if (!src) return [];
		const nodes = nav.getNodes();
		const depthOf = (id: string | null): number => {
			let depth = 0;
			let cur = id ? nodes.find((n) => n.id === id) : undefined;
			while (cur?.parentId) {
				depth++;
				cur = nodes.find((n) => n.id === cur?.parentId);
			}
			return depth;
		};
		const insideSource = (id: string): boolean => {
			let cur = nodes.find((n) => n.id === id);
			while (cur) {
				if (cur.id === src.id) return true;
				cur = cur.parentId
					? nodes.find((n) => n.id === cur?.parentId)
					: undefined;
			}
			return false;
		};
		return nodes
			.filter((n) => n.type === 'folder' && !insideSource(n.id))
			.map((n) => ({
				id: n.id,
				name: n.name || 'Untitled',
				depth: depthOf(n.id),
				isCurrent: n.id === (src.parentId ?? null),
			}));
	});

	const close = () => tree.requestMove(null);

	const moveTo = async (destId: string | null) => {
		const id = tree.moveRequestId();
		close();
		if (id) await tree.move(id, destId);
	};

	return (
		<Show when={source()}>
			{(src) => (
				<div
					role="dialog"
					aria-modal="true"
					aria-label="Move to folder"
					class="fixed inset-0 z-[70] flex items-end md:items-center justify-center"
				>
					<button
						type="button"
						class="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-default"
						onClick={close}
						aria-label="Cancel move"
						tabIndex={-1}
					/>
					<div class="relative z-10 w-full md:max-w-md max-h-[80dvh] flex flex-col bg-glass-bg-strong backdrop-blur-md border border-white/20 rounded-t-2xl md:rounded-2xl shadow-2xl shadow-black/40 dark:border-slate-700/50 pb-[env(safe-area-inset-bottom)]">
						<div class="flex items-center justify-between gap-2 p-4 border-b border-white/10">
							<h2 class="text-base font-bold text-foreground truncate">
								Move “{src().name}” to…
							</h2>
							<button
								type="button"
								onClick={close}
								class="min-h-11 min-w-11 text-foreground/60 hover:text-foreground"
								aria-label="Close"
							>
								✕
							</button>
						</div>
						<div class="overflow-y-auto py-1">
							<button
								type="button"
								class="w-full min-h-11 px-4 py-2 text-left text-sm text-foreground hover:bg-white/10 disabled:opacity-40"
								disabled={!src().parentId}
								onClick={() => moveTo(null)}
							>
								Top level
							</button>
							<For each={destinations()}>
								{(dest) => (
									<button
										type="button"
										class="w-full min-h-11 py-2 pr-4 text-left text-sm text-foreground hover:bg-white/10 disabled:opacity-40 truncate"
										style={{ 'padding-left': `${1 + dest.depth}rem` }}
										disabled={dest.isCurrent}
										onClick={() => moveTo(dest.id)}
									>
										{dest.name}
										<Show when={dest.isCurrent}>
											<span class="text-foreground/50"> (current)</span>
										</Show>
									</button>
								)}
							</For>
						</div>
						<p class="px-4 py-2 text-xs text-foreground/50 border-t border-white/10">
							Expand a folder first to list its subfolders here.
						</p>
					</div>
				</div>
			)}
		</Show>
	);
}
