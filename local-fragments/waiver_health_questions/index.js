/**
 * The waiver person's health questions (17-8921 section 5).
 *
 * fragment_params:
 *
 * @param {String} prefix - party identifier i.e. investor_1 (draft-investor_1 for the advisor-first draft)
 * @param {String} pipeline - pipeline association i.e. Investor 1
 * @param {String} eim_prefix - prefix of eim field keys i.e. investor
 * @param {Boolean} has_eim
 * @param {Boolean} required
 * @param {Boolean} draft - the advisor-first draft copy: other scopes' ids also get draft-
 * @param {Boolean} is_client - the client's role: answers start from the advisor's draft
 * @param {Boolean} is_joint_insured - true for Investor 2 (the second insured): leaves out what only the first insured's pages ask
 * @param {String} party - investor (default), owner, joint_owner, payor, trustee or child_policy_owner: which party's questions compile
 * @param {String} key - which list or block this inclusion is for, where the fragment has several
 */
import { applyDisplayIf } from "fragment-utils/applyDisplayIf/index.js";
import { hasEim } from "fragment-utils/hasEim/index.js";
import { removeShouldCompile } from "fragment-utils/removeShouldCompile/index.js";

export default ({ fragment_params, display_if }) => {
  const { prefix, required, has_eim, draft = false, is_client = false, is_joint_insured = false, party = "investor", key = "" } = fragment_params;

  let fields = [
    {
      id: `${draft ? "draft-" : ""}waiver-heading`,
      type: "form_paragraph",
      value: "Applying for waiver of premium or automatic payment benefit. These questions are about the person insured for this benefit.",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: {
              $exists: true
            }
          },
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: {
              $ne: "none"
            }
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}waiver-annual_premium_over_1500`,
      type: "radio_group",
      eim: hasEim("waiver_annual_premium_over_1500", fragment_params),
      title: "Will the annual premium payment for this policy be over $1,500?",
      options: [
        {
          value: "yes",
          label: "Yes"
        },
        {
          value: "no",
          label: "No"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: {
              $exists: true
            }
          },
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: {
              $ne: "none"
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-waiver-annual_premium_over_1500` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}waiver-health_problem`,
      type: "radio_group",
      eim: hasEim("waiver_health_problem", fragment_params),
      title: "Do you currently have any disability, disease or health problem?",
      options: [
        {
          value: "yes",
          label: "Yes"
        },
        {
          value: "no",
          label: "No"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: {
              $exists: true
            }
          },
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: {
              $ne: "none"
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-waiver-health_problem` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}waiver-serious_conditions`,
      type: "radio_group",
      eim: hasEim("waiver_serious_conditions", fragment_params),
      title: "Do you currently have (or have you ever had) any of the following: heart disease, stroke, cancer, the acquired immunodeficiency syndrome (AIDS) or a positive test for HIV, the AIDS virus?",
      options: [
        {
          value: "yes",
          label: "Yes"
        },
        {
          value: "no",
          label: "No"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: {
              $exists: true
            }
          },
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: {
              $ne: "none"
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-waiver-serious_conditions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}waiver-absent_from_work`,
      type: "radio_group",
      eim: hasEim("waiver_absent_from_work", fragment_params),
      title: "Are you currently (or have you been within the past 12 months) absent from your regular occupation for more than 15 days in a row for health reasons?",
      options: [
        {
          value: "yes",
          label: "Yes"
        },
        {
          value: "no",
          label: "No"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: {
              $exists: true
            }
          },
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: {
              $ne: "none"
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-waiver-absent_from_work` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}waiver-form_note`,
      type: "form_note",
      value: "If you answered yes to any of the questions above, the person insured for this benefit also completes the Personal history and Medical questions, or sections 1, 2 and 5 of the Supplement to the application – Individual underwriting evidence (form 17-8911), attached outside this workflow.",
      display_if: {
        $or: [
          {
            [`${draft ? "draft-" : ""}waiver-annual_premium_over_1500`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}waiver-health_problem`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}waiver-serious_conditions`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}waiver-absent_from_work`]: "yes"
          }
        ]
      }
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
