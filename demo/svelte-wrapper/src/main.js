import { mount } from 'svelte';
import App from './App.svelte';
import 'vanilla-tables/styles';

const app = mount(App, { target: document.getElementById('app') });

export default app;
