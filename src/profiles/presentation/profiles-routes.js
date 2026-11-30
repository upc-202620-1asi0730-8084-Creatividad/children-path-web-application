const profileView = () => import('./views/profile-view.vue');

const profilesRoutes = [
    {
        path: 'profile',
        name: 'profile',
        component: profileView,
        meta: { title: 'User Profiles' }
    }
];

export default profilesRoutes;