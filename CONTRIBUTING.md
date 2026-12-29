# Contributing

After cloning the repository, run

```shell
# Install dependencies
npm install

# Enable git hooks
npx husky install
```

## Node version

Use one of the following version:

- v22
- v24
- v26

## Testing

Running the tests:

```shell
npm test
```

## Code coverage

Please check the code coverage before submitting new code by opening the generated:

```shell
open coverage/lcov-report/index.html
```

## Style guide

The JavaScript style guide is configured in the [biome.json](biome.json) file and can be verified by running:

```shell
npm run lint
```
