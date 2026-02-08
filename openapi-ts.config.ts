import { defaultPlugins, type UserConfig } from '@hey-api/openapi-ts'

export default {
	input: './openapi.json',
	output: {
		path: './src/generated/openapi-ts',
	},
	plugins: [
		...defaultPlugins,
		{
			name: '@hey-api/transformers',
			dates: true,
		},
		{
			name: '@hey-api/sdk',
			transformer: true,
		},
	],
} satisfies UserConfig
