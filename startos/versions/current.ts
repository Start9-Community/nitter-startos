import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// Upstream has no tagged releases; the version is the date of the pinned
// master commit (see UPDATING.md).
export const current = VersionInfo.of({
  version: '2026.8.24:5',
  releaseNotes: {
    en_US: 'Updates the bundled Valkey cache to 9.2.1.',
    es_ES: 'Actualiza la caché Valkey incluida a la versión 9.2.1.',
    de_DE: 'Aktualisiert den mitgelieferten Valkey-Cache auf 9.2.1.',
    pl_PL: 'Aktualizuje dołączoną pamięć podręczną Valkey do wersji 9.2.1.',
    fr_FR: 'Met à jour le cache Valkey inclus vers la version 9.2.1.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
