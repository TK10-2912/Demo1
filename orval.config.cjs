module.exports = {
    'demo-api': {
        input: 'http://localhost:8080/api-docs',
        output: {
            mode: 'split',
            target: 'src/api/generated/api.ts',
            schemas: 'src/api/generated/model',
            client: 'axios',
            override: {
                mutator: {
                    path: './src/lib/axios-client.ts',
                    name: 'customInstance',
                },
            },
        },
    },
};
