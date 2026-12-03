import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// Upstream has no tagged releases; the version is the date of the pinned
// master commit (see UPDATING.md).
export const current = VersionInfo.of({
  version: '2026.8.24:5',
  releaseNotes: {
    en_US:
      'Remove X Account Sessions removes the selected sessions as soon as you submit the form.',
    es_ES:
      'Eliminar sesiones de cuenta de X elimina las sesiones seleccionadas en cuanto envías el formulario.',
    de_DE:
      '„X-Konto-Sitzungen entfernen“ entfernt die ausgewählten Sitzungen, sobald du das Formular absendest.',
    pl_PL:
      '„Usuń sesje konta X” usuwa wybrane sesje od razu po wysłaniu formularza.',
    fr_FR:
      '« Supprimer des sessions de compte X » supprime les sessions sélectionnées dès que vous envoyez le formulaire.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
