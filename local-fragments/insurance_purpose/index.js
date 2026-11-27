/**
 * Purpose of the insurance (17-8921).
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
      id: `${draft ? "draft-" : ""}policy-insurance_purposes`,
      type: "checkbox_group",
      title: "Why are you applying for this life insurance? Check all that apply:",
      options: [
        {
          value: "provide_income",
          label: "Provide income for another person"
        },
        {
          value: "estate_planning",
          label: "Estate planning and protection"
        },
        {
          value: "pay_debt",
          label: "Pay mortgages or debt (specify below):"
        },
        {
          value: "key_person",
          label: "Key person protection for business"
        },
        {
          value: "business_loan",
          label: "Business loan protection (specify below):"
        },
        {
          value: "buy_sell",
          label: "Business buy/sell insurance, provide details below"
        },
        {
          value: "final_expenses",
          label: "Pay for expenses after death"
        },
        {
          value: "other",
          label: "Other (specify):"
        },
        {
          value: "charity",
          label: "Give to charity"
        },
        {
          value: "savings_retirement",
          label: "As part of a savings or retirement plan"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-insurance_purposes` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-mortgage_amount`,
      type: "currency_field",
      label: "Mortgages",
      currency: "CAD",
      required_if: {
        [`${draft ? "draft-" : ""}policy-other_debt_amount`]: {
          $truthy: false
        }
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-insurance_purposes.pay_debt`]: "pay_debt"
      },
      errors: {
        field_required: "Give the mortgage or the other debt amount"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-mortgage_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-other_debt_amount`,
      type: "currency_field",
      label: "Other debt",
      currency: "CAD",
      display_if: {
        [`${draft ? "draft-" : ""}policy-insurance_purposes.pay_debt`]: "pay_debt"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-other_debt_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-outstanding_loans_amount`,
      type: "currency_field",
      label: "Outstanding loans",
      currency: "CAD",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-insurance_purposes.business_loan`]: "business_loan"
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-outstanding_loans_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-other_purpose`,
      type: "free_text_field",
      label: "Other purpose (specify)",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-insurance_purposes.other`]: "other"
      },
      errors: {
        field_required: "Required"
      },
      max_length: 42,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-other_purpose` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-buy_sell_heading`,
      type: "form_paragraph",
      value: "Business buy/sell",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        [`${draft ? "draft-" : ""}policy-insurance_purposes.buy_sell`]: "buy_sell"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-business_net_income`,
      type: "currency_field",
      label: "What’s the annual net income of the business?",
      currency: "CAD",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-insurance_purposes.buy_sell`]: "buy_sell"
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-business_net_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-business_market_value`,
      type: "currency_field",
      label: "What is the fair market value of the business?",
      currency: "CAD",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-insurance_purposes.buy_sell`]: "buy_sell"
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-business_market_value` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-business_ownership_pct`,
      type: "number_field",
      label: "How much of the business do the people being insured own? First insured (%)",
      min: 0,
      max: 100,
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-insurance_purposes.buy_sell`]: "buy_sell"
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-business_ownership_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_2-business_ownership_pct`,
      type: "number_field",
      label: "Joint insured (%)",
      min: 0,
      max: 100,
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-insurance_purposes.buy_sell`]: "buy_sell"
          },
          {
            "context.second_insured": "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_2-business_ownership_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-all_business_owners_insured`,
      type: "radio_group",
      title: "Are all the owners of the business insured, or applying for life insurance?",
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
        [`${draft ? "draft-" : ""}policy-insurance_purposes.buy_sell`]: "buy_sell"
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-all_business_owners_insured` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-business_owners_details`,
      type: "free_text_field",
      label: "If yes, provide details",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-insurance_purposes.buy_sell`]: "buy_sell"
          },
          {
            [`${draft ? "draft-" : ""}policy-all_business_owners_insured`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-business_owners_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-business_owners_reason`,
      type: "free_text_field",
      label: "If no, state why not",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-insurance_purposes.buy_sell`]: "buy_sell"
          },
          {
            [`${draft ? "draft-" : ""}policy-all_business_owners_insured`]: "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-business_owners_reason` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
