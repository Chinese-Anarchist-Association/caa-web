export default
import.meta.glob([
    '@/views/AParty/audio/**/*.aac',
], {
    eager: true,
    query: '?url',
    import: 'default',
});