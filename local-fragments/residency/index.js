/**
 * Citizenship, years in Canada and tax residency.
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
      id: `${prefix}-in_canada_since_birth`,
      type: "radio_group",
      title: "Have you lived in Canada since you were born?",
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
      errors: {
        field_required: "Required"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("in_canada_since_birth", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-in_canada_since_birth` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-time_in_canada_heading`,
      type: "form_paragraph",
      value: "How long have you lived in Canada?",
      display_if: {
        [`${prefix}-in_canada_since_birth`]: "no"
      },
      should_compile: !is_joint_insured
    },
    {
      id: `${prefix}-years_in_canada`,
      type: "number_field",
      label: "Years",
      min: 0,
      required: required,
      display_if: {
        [`${prefix}-in_canada_since_birth`]: "no"
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("years_in_canada", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-years_in_canada` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-months_in_canada`,
      type: "number_field",
      label: "Months",
      min: 0,
      max: 11,
      display_if: {
        [`${prefix}-in_canada_since_birth`]: "no"
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("months_in_canada", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-months_in_canada` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-f8_tax_heading`,
      type: "form_paragraph",
      value: "Your tax residency (printed if you own the policy)",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-citizen_or_pr`,
      options: [
        {
          label: "Yes",
          value: "yes"
        },
        {
          label: "No",
          value: "no"
        }
      ],
      required: required,
      title: "Are you a Canadian citizen or permanent resident?",
      type: "radio_group",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-citizen_or_pr",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-citizen_or_pr` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-citizen_or_pr`,
      type: "radio_group",
      title: "Are you a Canadian citizen or permanent resident?",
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
      errors: {
        field_required: "Required"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("citizen_or_pr", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-citizen_or_pr` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-pr_applied`,
      type: "radio_group",
      title: "If no, have you applied for permanent resident status?",
      options: [
        {
          value: "yes",
          label: "Yes, provide date of application"
        },
        {
          value: "no",
          label: "No, provide full details"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-citizen_or_pr`]: "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-pr_applied` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-pr_application_date`,
      type: "date_field",
      label: "Date of application",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-citizen_or_pr`]: "no"
              },
              {
                [`${prefix}-pr_applied`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-pr_application_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-citizen_or_pr`]: "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-pr_status`,
      options: [
        {
          label: "You have applied for permanent resident status",
          value: "applied"
        },
        {
          label: "You haven’t applied for permanent resident status, provide details below:",
          value: "not_applied"
        }
      ],
      required: required,
      title: "If no, check one:",
      type: "radio_group",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-pr_status",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-pr_status` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-pr_status`,
      type: "radio_group",
      title: "If no, check one:",
      options: [
        {
          value: "applied",
          label: "You have applied for permanent resident status"
        },
        {
          value: "not_applied",
          label: "You haven’t applied for permanent resident status, provide details below:"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-citizen_or_pr`]: "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("pr_status", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-pr_status` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $or: [
          {
            $and: [
              {
                "context.application_form": "17-8921"
              },
              {
                $and: [
                  {
                    [`${prefix}-citizen_or_pr`]: "no"
                  },
                  {
                    [`${prefix}-pr_status`]: "not_applied"
                  }
                ]
              }
            ]
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                $and: [
                  {
                    [`${prefix}-citizen_or_pr`]: "no"
                  },
                  {
                    [`${prefix}-pr_applied`]: "no"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-pr_details`,
      label: "Details",
      max_length: 72,
      required: required,
      type: "free_text_field",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-pr_details",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-pr_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-pr_details`,
      type: "free_text_field",
      label: "Details",
      required: required,
      display_if: {
        $or: [
          {
            $and: [
              {
                "context.application_form": "17-8921"
              },
              {
                $and: [
                  {
                    [`${prefix}-citizen_or_pr`]: "no"
                  },
                  {
                    [`${prefix}-pr_status`]: "not_applied"
                  }
                ]
              }
            ]
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                $and: [
                  {
                    [`${prefix}-citizen_or_pr`]: "no"
                  },
                  {
                    [`${prefix}-pr_applied`]: "no"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 72,
      should_compile: !is_joint_insured,
      eim: hasEim("pr_details", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-pr_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-tax_resident_canada`,
      options: [
        {
          label: "Yes",
          value: "yes"
        },
        {
          label: "No",
          value: "no"
        }
      ],
      required: required,
      title: "Are you a resident of Canada for income tax purposes?",
      type: "radio_group",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-tax_resident_canada",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tax_resident_canada` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tax_resident_canada`,
      type: "radio_group",
      title: "Are you a resident of Canada for income tax purposes?",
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
      errors: {
        field_required: "Required"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("tax_resident_canada", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tax_resident_canada` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        [`${prefix}-tax_resident_canada`]: "no"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-tax_residency_details`,
      label: "If no, provide full details",
      max_length: 75,
      required: required,
      type: "free_text_field",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-tax_residency_details",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tax_residency_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tax_residency_details`,
      type: "free_text_field",
      label: "If no, provide full details",
      required: required,
      display_if: {
        [`${prefix}-tax_resident_canada`]: "no"
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      should_compile: !is_joint_insured,
      eim: hasEim("tax_residency_details", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tax_residency_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-owner_tax_heading`,
      type: "form_paragraph",
      value: "Your tax residency (printed for you if you own the policy)",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8921"
      }
    },
    {
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-us_tax_person`,
      options: [
        {
          label: "Yes",
          value: "yes"
        },
        {
          label: "No",
          value: "no"
        }
      ],
      required: required,
      title: "Are you a United States citizen or a U.S. resident for U.S. tax purposes?",
      type: "radio_group",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-us_tax_person",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-us_tax_person` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-us_tax_person`,
      type: "radio_group",
      title: "Are you a United States citizen or a U.S. resident for U.S. tax purposes?",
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
      errors: {
        field_required: "Required"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("us_tax_person", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-us_tax_person` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        [`${prefix}-us_tax_person`]: "yes"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-us_tin`,
      label: "If yes, U.S. taxpayer identification number (TIN)",
      required: required,
      type: "free_text_field",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-us_tin",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-us_tin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-us_tin`,
      type: "free_text_field",
      label: "If yes, U.S. taxpayer identification number (TIN)",
      required: required,
      display_if: {
        [`${prefix}-us_tax_person`]: "yes"
      },
      errors: {
        field_required: "Required"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("us_tin", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-us_tin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-other_tax_residence`,
      options: [
        {
          label: "Yes",
          value: "yes"
        },
        {
          label: "No",
          value: "no"
        }
      ],
      required: required,
      title: "Are you a resident for tax purposes in a country or region other than Canada or the United States?",
      type: "radio_group",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-other_tax_residence",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tax_residence` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_tax_residence`,
      type: "radio_group",
      title: "Are you a resident for tax purposes in a country or region other than Canada or the United States?",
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
      errors: {
        field_required: "Required"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("other_tax_residence", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tax_residence` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        [`${prefix}-other_tax_residence`]: "yes"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-other_tax_jurisdictions`,
      label: "Jurisdictions of residence for tax purposes",
      required: required,
      type: "free_text_field",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-other_tax_jurisdictions",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tax_jurisdictions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_tax_jurisdictions`,
      type: "free_text_field",
      label: "Jurisdictions of residence for tax purposes",
      required: required,
      display_if: {
        [`${prefix}-other_tax_residence`]: "yes"
      },
      errors: {
        field_required: "Required"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("other_tax_jurisdictions", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tax_jurisdictions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        [`${prefix}-other_tax_residence`]: "yes"
      },
      id: `${prefix}-other_tin`,
      label: "Taxpayer identification number (TIN)",
      type: "free_text_field",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-other_tin",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_tin`,
      type: "free_text_field",
      label: "Taxpayer identification number (TIN)",
      display_if: {
        [`${prefix}-other_tax_residence`]: "yes"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("other_tin", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        [`${prefix}-other_tax_residence`]: "yes"
      },
      errors: {
        field_required: "Give the TIN, or a reason you don't have one"
      },
      id: `${prefix}-no_tin_reason`,
      options: [
        {
          label: "I will apply or have applied for a TIN, but have not yet received it",
          value: "will_apply"
        },
        {
          label: "My jurisdiction of tax residence does not issue TINs to its residents",
          value: "not_issued"
        },
        {
          label: "Other reason:",
          value: "other"
        }
      ],
      required_if: {
        [`${prefix}-other_tin`]: {
          $truthy: false
        }
      },
      title: "If you don’t have a TIN for a specific jurisdiction, check one reason:",
      type: "radio_group",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-no_tin_reason",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-no_tin_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-no_tin_reason`,
      type: "radio_group",
      title: "If you don’t have a TIN for a specific jurisdiction, check one reason:",
      options: [
        {
          value: "will_apply",
          label: "I will apply or have applied for a TIN, but have not yet received it"
        },
        {
          value: "not_issued",
          label: "My jurisdiction of tax residence does not issue TINs to its residents"
        },
        {
          value: "other",
          label: "Other reason:"
        }
      ],
      required_if: {
        [`${prefix}-other_tin`]: {
          $truthy: false
        }
      },
      display_if: {
        [`${prefix}-other_tax_residence`]: "yes"
      },
      errors: {
        field_required: "Give the TIN, or a reason you don't have one"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("no_tin_reason", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-no_tin_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            [`${prefix}-other_tax_residence`]: "yes"
          },
          {
            [`${prefix}-no_tin_reason`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-no_tin_reason_other`,
      label: "Other reason",
      required: required,
      type: "free_text_field",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-no_tin_reason_other",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-no_tin_reason_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-no_tin_reason_other`,
      type: "free_text_field",
      label: "Other reason",
      required: required,
      display_if: {
        $and: [
          {
            [`${prefix}-other_tax_residence`]: "yes"
          },
          {
            [`${prefix}-no_tin_reason`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: !is_joint_insured,
      eim: hasEim("no_tin_reason_other", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-no_tin_reason_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-in_canada_since_birth`,
      options: [
        {
          label: "Yes",
          value: "yes"
        },
        {
          label: "No",
          value: "no"
        }
      ],
      required: required,
      title: "Have you lived in Canada since you were born?",
      type: "radio_group",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-in_canada_since_birth",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-in_canada_since_birth` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-time_in_canada_heading`,
      type: "form_paragraph",
      value: "How long have you lived in Canada?",
      display_if: {
        [`${prefix}-in_canada_since_birth`]: "no"
      },
      should_compile: is_joint_insured
    },
    {
      display_if: {
        [`${prefix}-in_canada_since_birth`]: "no"
      },
      errors: {
        field_required: "Required",
        invalid_value: "Enter a valid number"
      },
      id: `${prefix}-years_in_canada`,
      label: "Years",
      min: 0,
      required: required,
      type: "number_field",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-years_in_canada",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-years_in_canada` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        [`${prefix}-in_canada_since_birth`]: "no"
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      id: `${prefix}-months_in_canada`,
      label: "Months",
      max: 11,
      min: 0,
      type: "number_field",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-months_in_canada",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-months_in_canada` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
