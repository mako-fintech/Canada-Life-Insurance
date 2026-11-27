/**
 * Net worth, bankruptcy, purposes and business finances (17-8921 9.x, 17-8908 14.26 to 14.30).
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
      id: `${prefix}-net_worth`,
      type: "currency_field",
      label: "What’s your personal net worth (your assets minus your liabilities)?",
      currency: "CAD",
      required: required,
      errors: {
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("net_worth", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-net_worth` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_estate_estimate`,
      type: "currency_field",
      label: "b) If the purpose is estate conservation: estimated value of the estate",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_life_purposes.estate_conservation`]: "estate_conservation"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_estate_estimate` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_mortgage_outstanding`,
      type: "radio_group",
      title: "c) Is the amount of any outstanding mortgage or debt being insured?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_mortgage_outstanding` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_mortgage_amount`,
      type: "currency_field",
      label: "If yes, the total amount outstanding",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_mortgage_outstanding`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_mortgage_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_loan_amount`,
      type: "currency_field",
      label: "If applying for loan protection: the loan amount",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_life_purposes.business_loan`]: "business_loan"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_loan_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_business_heading`,
      type: "form_paragraph",
      value: "If applying for insurance for business purposes, provide financial details",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      should_compile: party === "investor"
    },
    {
      id: `${prefix}-a8908_biz_net_worth_entity`,
      type: "free_text_field",
      label: "Net worth of the entity (owner’s equity)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_net_worth_entity` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_gross_revenue`,
      type: "free_text_field",
      label: "Gross annual revenue, last year",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_gross_revenue` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_net_income`,
      type: "free_text_field",
      label: "Net annual income before taxes, last year",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_net_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_fair_market_value`,
      type: "free_text_field",
      label: "Fair market value of the entity",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_fair_market_value` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_fmv_method`,
      type: "free_text_field",
      label: "How the fair market value was calculated",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_fmv_method` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_other_creditor_insurance`,
      type: "free_text_field",
      label: "Other creditor insurance in force",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      max_length: 75,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_other_creditor_insurance` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_ownership_pct`,
      type: "free_text_field",
      label: "Percentage of the entity owned by this insured",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_ownership_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_key_person_reason`,
      type: "free_text_field",
      label: "Why this insured is a key person",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      max_length: 75,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_key_person_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_salary_bonus`,
      type: "free_text_field",
      label: "Annual salary and bonus (current year projected)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_salary_bonus` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_biz_loan_amount`,
      type: "currency_field",
      label: "b) Business loan insurance: amount of the outstanding business loan",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
              },
              {
                [`${prefix}-a8908_life_purposes.business_loan`]: "business_loan"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_biz_loan_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_biz_loan_terms`,
      type: "number_field",
      label: "Repayment terms (years)",
      min: 0,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
              },
              {
                [`${prefix}-a8908_life_purposes.business_loan`]: "business_loan"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_biz_loan_terms` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_biz_loan_date`,
      type: "date_field",
      label: "Date the loan was approved",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
              },
              {
                [`${prefix}-a8908_life_purposes.business_loan`]: "business_loan"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_biz_loan_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_owners_insured`,
      type: "radio_group",
      title: "e) Are all entity owners or key persons already insured, or applying for insurance?",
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
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_owners_insured` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_partner_count`,
      type: "number_field",
      label: "If yes, number of partners or key persons",
      min: 0,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
              },
              {
                [`${prefix}-a8908_biz_owners_insured`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_partner_count` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_partner_coverage`,
      type: "free_text_field",
      label: "Amount of coverage for each partner or key person",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
              },
              {
                [`${prefix}-a8908_biz_owners_insured`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_partner_coverage` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_biz_not_insured_reason`,
      type: "free_text_field",
      label: "If no, reason",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-insurance_type`]: "business"
              },
              {
                [`${prefix}-a8908_biz_owners_insured`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_biz_not_insured_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-bankruptcy`,
      type: "radio_group",
      title: "Within the past 5 years, have you been insolvent, applied for or declared bankruptcy, or submitted a formal consumer proposal to seek protection from creditors?",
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
      display_if: {
        "context.application_form": "17-8921"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-bankruptcy` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-bankruptcy_details`,
      type: "free_text_field",
      label: "If yes, provide details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-bankruptcy`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-bankruptcy_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-bankruptcy_discharged`,
      type: "radio_group",
      title: "In the case of bankruptcy, has it been discharged?",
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
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-bankruptcy`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-bankruptcy_discharged` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-discharge_date`,
      type: "date_field",
      label: "If yes, date discharged",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-bankruptcy`]: "yes"
              },
              {
                [`${prefix}-bankruptcy_discharged`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-discharge_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-not_discharged_reason`,
      type: "free_text_field",
      label: "If no, explain why not",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-bankruptcy`]: "yes"
              },
              {
                [`${prefix}-bankruptcy_discharged`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 67,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-not_discharged_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_26_1`,
      type: "radio_group",
      title: "Within the past 5 years, have you or the owner been insolvent, declared or petitioned into bankruptcy, or otherwise sought protection from creditors?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_26_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_26_1_details`,
      type: "free_text_field",
      label: "If yes, provide details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_26_1`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_26_1_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_26_2`,
      type: "radio_group",
      title: "Within the past 5 years, have you or the owner been insolvent, declared or petitioned into bankruptcy, or otherwise sought protection from creditors?",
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
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_26_1`]: "yes"
          }
        ]
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_26_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_26_2_details`,
      type: "date_field",
      label: "If yes, provide date of discharge",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_14_26_1`]: "yes"
              },
              {
                [`${prefix}-a8908_14_26_2`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_26_2_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_26_2_if_no`,
      type: "free_text_field",
      label: "If no, provide full details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_14_26_1`]: "yes"
              },
              {
                [`${prefix}-a8908_14_26_2`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_26_2_if_no` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_life_purposes`,
      type: "checkbox_group",
      title: "Why are you applying for this life insurance? Check all that apply:",
      options: [
        {
          value: "income_survivor",
          label: "Income for survivor"
        },
        {
          value: "key_person",
          label: "Key person protection"
        },
        {
          value: "mortgage_debt",
          label: "Mortgage/debt cancellation"
        },
        {
          value: "business_succession",
          label: "Business succession/equity purchase"
        },
        {
          value: "last_expenses",
          label: "Last expenses"
        },
        {
          value: "savings_retirement",
          label: "Savings/retirement fund"
        },
        {
          value: "estate_conservation",
          label: "Estate conservation"
        },
        {
          value: "charitable_giving",
          label: "Charitable giving"
        },
        {
          value: "business_loan",
          label: "Business loan protection (provide copy of agreement)"
        },
        {
          value: "other_personal",
          label: "Other (specify):"
        },
        {
          value: "other_business",
          label: "Other (specify):"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.life": {
              $in: [
                "life"
              ]
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_life_purposes` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_life_purposes_other_personal`,
      type: "free_text_field",
      label: "Other personal purpose (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_life_purposes.other_personal`]: "other_personal"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 40,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_life_purposes_other_personal` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_ci_purposes`,
      type: "checkbox_group",
      title: "Why are you applying for this critical illness insurance? Check all that apply:",
      options: [
        {
          value: "personal_family",
          label: "Personal/family protection"
        },
        {
          value: "mortgage",
          label: "Mortgage protection"
        },
        {
          value: "key_person",
          label: "Business key person"
        },
        {
          value: "business_loan",
          label: "Business loan insurance"
        },
        {
          value: "buy_sell",
          label: "Business buy-sell, shareholder"
        },
        {
          value: "other",
          label: "Other (specify):"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.critical_illness": "critical_illness"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_ci_purposes` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_ci_purposes_other`,
      type: "free_text_field",
      label: "Other (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_ci_purposes.other`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 73,
      should_compile: (party === "investor") && (!is_joint_insured),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_ci_purposes_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_life_purposes_other_business`,
      type: "free_text_field",
      label: "Other business purpose (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_life_purposes.other_business`]: "other_business"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 49,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_life_purposes_other_business` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      currency: "CAD",
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-net_worth`,
      label: "What’s your personal net worth (your assets minus your liabilities)?",
      required: required,
      type: "currency_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-net_worth",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-net_worth` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-annual_income`,
      type: "currency_field",
      label: "First owner: annual earned income",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_annual_income",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-annual_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-net_worth`,
      type: "currency_field",
      label: "First owner: net worth",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_net_worth",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-net_worth` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-annual_income`,
      type: "currency_field",
      label: "Second owner: annual earned income",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_annual_income",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-annual_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-net_worth`,
      type: "currency_field",
      label: "Second owner: net worth",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_net_worth",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-net_worth` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
