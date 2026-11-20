/**
 * General information (17-8921 1.x, 17-8908 section 1).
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
      id: `${draft ? "draft-" : ""}policy-insurance_type`,
      type: "radio_group",
      title: "What type of insurance are you applying for?",
      options: [
        {
          value: "personal",
          label: "Personal"
        },
        {
          value: "business",
          label: "Business"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      eim: hasEim("insurance_type", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-insurance_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-correspondence_language`,
      type: "radio_group",
      title: "What language would you like your policy and future correspondence in?",
      options: [
        {
          value: "english",
          label: "English"
        },
        {
          value: "french",
          label: "French"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      eim: hasEim("correspondence_language", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-correspondence_language` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-province_signed`,
      type: "dropdown",
      label: "1.2 Province application signed in:",
      options: [
        {
          value: "Alberta",
          label: "Alberta"
        },
        {
          value: "British Columbia",
          label: "British Columbia"
        },
        {
          value: "Manitoba",
          label: "Manitoba"
        },
        {
          value: "New Brunswick",
          label: "New Brunswick"
        },
        {
          value: "Newfoundland and Labrador",
          label: "Newfoundland and Labrador"
        },
        {
          value: "Northwest Territories",
          label: "Northwest Territories"
        },
        {
          value: "Nova Scotia",
          label: "Nova Scotia"
        },
        {
          value: "Nunavut",
          label: "Nunavut"
        },
        {
          value: "Ontario",
          label: "Ontario"
        },
        {
          value: "Prince Edward Island",
          label: "Prince Edward Island"
        },
        {
          value: "Quebec",
          label: "Quebec"
        },
        {
          value: "Saskatchewan",
          label: "Saskatchewan"
        },
        {
          value: "Yukon",
          label: "Yukon"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      eim: hasEim("province_signed", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-province_signed` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-ul_deduction_method`,
      type: "radio_group",
      title: "If applying for universal life insurance with more than one investment account:",
      options: [
        {
          value: "proportionately",
          label: "a) Withdraw monthly deductions proportionately from all existing investment accounts"
        },
        {
          value: "one_account",
          label: "b) Withdraw monthly deductions entirely from the following investment account"
        }
      ],
      display_if: {
        "context.policy-plan_type": "universal_life"
      },
      eim: hasEim("ul_deduction_method", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-ul_deduction_method` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-ul_deduction_account`,
      type: "free_text_field",
      label: "Name of investment account",
      required: required,
      display_if: {
        $and: [
          {
            "context.policy-plan_type": "universal_life"
          },
          {
            [`${draft ? "draft-" : ""}policy-ul_deduction_method`]: "one_account"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 38,
      eim: hasEim("ul_deduction_account", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-ul_deduction_account` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "draft-advisor_first_note",
      type: "form_note",
      value: "Advisor-first: you’re preparing a draft. The client goes through every page next, can change any answer, and signs. Your draft answers aren’t printed or saved to the client’s record; the client’s final answers are.",
      display_if: {
        "context.application_form": "17-8921"
      },
      should_compile: draft
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
