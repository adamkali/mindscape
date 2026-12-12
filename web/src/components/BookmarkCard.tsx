import { A } from '@solidjs/router';
import { type ComponentProps, createMemo } from 'solid-js';
import type { RepositoryBookmark } from '@/api';
import { useDraggableNode } from '@/hooks/useDragNode';
import { Button, Card } from './atoms';
import { DeleteIcon, EditIcon, MoveIcon } from './icons';

interface BookmarkCardProps extends ComponentProps<'div'> {
	bookmark: RepositoryBookmark;
	onDelete?: (bookmarkId: string, parentFolderId: string) => void;
	onEdit?: (bookmark: RepositoryBookmark) => void;
	onMove?: (bookmarkId: string) => void;
}

const faviconeUrl = 'https://favicone.com/';
const getFaviconUrl = (url: string): string => {
	try {
		const urlObj = new URL(url);
		return `${faviconeUrl}${urlObj.hostname}`;
	} catch {
		return '';
	}
};

export default function BookmarkCard(props: BookmarkCardProps) {
	const faviconUrl = createMemo(() => getFaviconUrl(props.bookmark.link || ''));
	const { isDragging, draggableProps } = useDraggableNode(() => ({
		type: 'bookmark',
		id: props.bookmark.id ?? '',
		name: props.bookmark.name ?? undefined,
		link: props.bookmark.link ?? undefined,
	}));

	return (
		<Card
			variant="glass"
			class={`md:w-64 hover:scale-105 active:scale-95 cursor-pointer ${isDragging() ? 'opacity-50' : ''}`}
			{...draggableProps}
			onClick={(e) => e.stopPropagation()}
		>
			<div class="flex items-center justify-between px-4">
				<A
					class="flex flex-1 items-center"
					href={props.bookmark.link || ''}
					rel="noopener noreferrer"
					target="_blank"
				>
					{faviconUrl() && (
						<img
							src={faviconUrl()}
							alt="favicon"
							class="w-4 h-4 mr-3 rounded-sm"
							onError={(e) => {
								(e.target as HTMLImageElement).style.display = 'none';
							}}
						/>
					)}
					<span class="text-base font-bold truncate">
						{props.bookmark.name}
					</span>
				</A>

				{props.onMove && (
					<Button
						variant="secondary"
						icon
						class="p-1 ml-2 text-xs flex-shrink-0 hidden max-md:inline-flex pointer-coarse:inline-flex"
						aria-label="Move bookmark"
						title="Move bookmark"
						onClick={(e) => {
							e.preventDefault();
							e.stopPropagation();
							if (props.onMove && props.bookmark.id) {
								props.onMove(props.bookmark.id);
							}
						}}
					>
						<MoveIcon />
					</Button>
				)}

				{props.onEdit && (
					<Button
						variant="secondary"
						icon
						aria-label="Edit bookmark"
						class="p-1 ml-2 text-xs flex-shrink-0"
						onClick={(e) => {
							e.preventDefault();
							e.stopPropagation();
							props.onEdit?.(props.bookmark);
						}}
					>
						<EditIcon />
					</Button>
				)}

				{props.onDelete && (
					<Button
						variant="danger"
						icon
						aria-label="Delete bookmark"
						class="p-1 ml-2 text-xs flex-shrink-0"
						onClick={(e) => {
							e.preventDefault();
							e.stopPropagation();
							if (
								props.onDelete &&
								props.bookmark.id &&
								props.bookmark.folderId
							) {
								props.onDelete(props.bookmark.id, props.bookmark.folderId);
							}
						}}
					>
						<DeleteIcon />
					</Button>
				)}
			</div>
		</Card>
	);
}
