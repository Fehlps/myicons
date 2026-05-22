# MyIcons

A beautiful & consistent icon library, inspired by [Lucide](https://lucide.dev).

## Features

- Clean, consistent SVG icons
- Multiple framework packages (React, Vue, Svelte)
- Tree-shakeable
- TypeScript support
- Customizable via props (size, color, strokeWidth)

## Packages

| Package | Description |
|---|---|
| `myicons-react` | React components |
| `myicons-vue` | Vue components |
| `myicons-svelte` | Svelte components |

## Usage

### React

```jsx
import { Home, Settings, User } from 'myicons-react';

function App() {
  return <Home size={24} color="currentColor" strokeWidth={2} />;
}
```

### Vue

```vue
<script setup>
import { Home } from 'myicons-vue';
</script>

<template>
  <Home :size="24" color="currentColor" :stroke-width="2" />
</template>
```

## Icon Design Guidelines

- 24x24 viewport
- 2px stroke width
- Round line caps and joins
- 1px padding inside the viewBox
- No fills (stroke only)

## Contributing

1. Add your SVG to `icons/`
2. Run `pnpm icons:build`
3. Submit a pull request

## License

ISC
