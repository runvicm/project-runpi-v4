import {
  type RouteConfig,
  index,
  layout,
  route,
} from '@react-router/dev/routes';

export default [
  layout('routes/layout.tsx', [
    index('routes/home.tsx'),
    route('/events/:slug', 'routes/details.tsx'),
    route('/events/submissions', 'routes/submit-event.tsx'),
  ]),
] satisfies RouteConfig;
