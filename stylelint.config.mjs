import noLessColorRule from './.stylelint/no-less-color-without-css-fallback.mjs';

/** @type {import('stylelint').Config} */
export default {
    extends: ["stylelint-config-standard-less"],
    plugins: [noLessColorRule],
    rules: {
        'custom/no-less-color-without-css-fallback': true,

        "at-rule-empty-line-before": null,
        "comment-empty-line-before": null,
        "custom-property-empty-line-before": null,
        "declaration-empty-line-before": null,
        "rule-empty-line-before": null,
        "font-family-no-missing-generic-family-keyword": null,
        "number-max-precision": null,

        // Ignored for now, re-enable when we have a better understanding of the implications
        "no-descending-specificity": null,
        "no-duplicate-selectors": null,

        // stylelint-config-recommended-less doesn't disable this new v18 rule yet, but it
        // can't handle LESS operations (`1 - @var * 2`) or escapes (`~"calc(…)"`).
        // See https://github.com/stylelint-less/stylelint-less/issues/159
        "value-no-invalid": null,
    }
};
