import type { INodeProperties } from 'n8n-workflow';

const showOnlyFor = {
	operation: ['create'],
	resource: ['save'],
};

export const saveCreateDescription: INodeProperties[] = [
	{
		displayName: 'URL',
		name: 'url',
		type: 'string',
		default: '',
		displayOptions: {
			show: showOnlyFor,
		},
		routing: {
			send: {
				type: 'body',
				property: 'url',
				value: '={{$value ? $value : undefined}}',
			},
		},
	},
	{
		displayName: 'Content ID',
		name: 'content_id',
		type: 'string',
		default: '',
		displayOptions: {
			show: showOnlyFor,
		},
		routing: {
			send: {
				type: 'body',
				property: 'content_id',
				value: '={{$value ? $value : undefined}}',
			},
		},
	},
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		default: '',
		displayOptions: {
			show: showOnlyFor,
		},
		routing: {
			send: {
				type: 'body',
				property: 'title',
				value: '={{$value ? $value : undefined}}',
			},
		},
	},
	{
		displayName: 'HTML',
		name: 'html',
		type: 'string',
		default: '',
		displayOptions: {
			show: showOnlyFor,
		},
		routing: {
			send: {
				type: 'body',
				property: 'html',
				value: '={{$value ? $value : undefined}}',
			},
		},
	},
	{
		displayName: 'Content Type',
		name: 'content_type',
		type: 'options',
		default: 'text/html',
		description: 'The media type of the document html was captured from, as document.contentType reports it. Allowed only with html; omitted means text/html.',
		options: [
			{ name: 'Text/html', value: 'text/html' },
			{ name: 'Text/markdown', value: 'text/markdown' },
			{ name: 'Text/plain', value: 'text/plain' },
		],
		displayOptions: {
			show: showOnlyFor,
		},
		routing: {
			send: {
				type: 'body',
				property: 'content_type',
				value: '={{$value ? $value : undefined}}',
			},
		},
	},
	{
		displayName: 'Charset',
		name: 'charset',
		type: 'string',
		default: '',
		description: 'The encoding the browser decoded the text document with, as document.characterSet reports it. Allowed only with a content_type of text/markdown or text/plain.',
		displayOptions: {
			show: showOnlyFor,
		},
		routing: {
			send: {
				type: 'body',
				property: 'charset',
				value: '={{$value ? $value : undefined}}',
			},
		},
	},
	{
		displayName: 'Tags',
		name: 'tags',
		type: 'string',
		default: [],
		description: 'Tags for the new save; at most 10',
		typeOptions: {
			multipleValues: true,
		},
		displayOptions: {
			show: showOnlyFor,
		},
		routing: {
			send: {
				type: 'body',
				property: 'tags',
				value: '={{$value ? $value : undefined}}',
			},
		},
	},
	{
		displayName: 'Background',
		name: 'background',
		type: 'boolean',
		default: false,
		description: 'Whether to background',
		displayOptions: {
			show: showOnlyFor,
		},
		routing: {
			send: {
				type: 'body',
				property: 'background',
				value: '={{$value ? $value : undefined}}',
			},
		},
	},
	{
		displayName: 'Is Favorite',
		name: 'is_favorite',
		type: 'boolean',
		default: false,
		description: 'Whether the save is favorite',
		displayOptions: {
			show: showOnlyFor,
		},
		routing: {
			send: {
				type: 'body',
				property: 'is_favorite',
				value: '={{$value ? $value : undefined}}',
			},
		},
	},
	{
		displayName: 'Is Archived',
		name: 'is_archived',
		type: 'boolean',
		default: false,
		description: 'Whether the save is archived',
		displayOptions: {
			show: showOnlyFor,
		},
		routing: {
			send: {
				type: 'body',
				property: 'is_archived',
				value: '={{$value ? $value : undefined}}',
			},
		},
	},
];
