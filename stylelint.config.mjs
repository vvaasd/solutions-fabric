/** @type {import('stylelint').Config} */
export default {
  extends: [
    'stylelint-config-html',
    'stylelint-config-recommended',
    'stylelint-config-tailwindcss',
  ],
  rules: {
    'at-rule-no-unknown': null,
  },
  defaultSeverity: 'warning',
};
