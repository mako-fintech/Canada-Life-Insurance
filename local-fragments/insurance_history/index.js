/**
 * Existing and declined insurance (17-8921 7.x, 17-8908 14.7 and 14.8).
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
      id: `${prefix}-other_insurance`,
      type: "radio_group",
      title: "9.6 Other than group insurance, do any of the people to be insured have individual life, disability or critical illness insurance in force or have other applications pending?",
      options: [
        {
          value: "yes",
          label: "Yes"
        },
        {
          value: "no",
          label: "No, skip to 9.8"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_insurance` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-insurance_history`,
      type: "multi_sub_form",
      title: "9.7 Details of insurance history",
      max: 3,
      button_text: "Add a policy",
      remove_text: "Remove",
      fields: [
        {
          id: "company",
          type: "radio_group",
          title: "Insurance company",
          options: [
            {
              value: "canada_life",
              label: "Canada Life"
            },
            {
              value: "other",
              label: "Other:"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "other_company",
          type: "free_text_field",
          label: "Other insurance company",
          required: required,
          display_if: {
            [`${prefix}-insurance_history.$.company`]: "other"
          },
          errors: {
            field_required: "Required"
          },
          max_length: 26
        },
        {
          id: "type",
          type: "radio_group",
          title: "Type of insurance",
          options: [
            {
              value: "life",
              label: "Life"
            },
            {
              value: "critical_illness",
              label: "Critical illness"
            },
            {
              value: "disability",
              label: "Disability"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "base_amount",
          type: "currency_field",
          label: "Amount of insurance: Base insurance",
          currency: "CAD",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "adb_amount",
          type: "currency_field",
          label: "Accidental death benefit",
          currency: "CAD"
        },
        {
          id: "waiver_amount",
          type: "currency_field",
          label: "Waiver of premium",
          currency: "CAD"
        },
        {
          id: "purpose",
          type: "radio_group",
          title: "Personal or business",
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
          }
        },
        {
          id: "status",
          type: "radio_group",
          title: "Status of policy",
          options: [
            {
              value: "in_force",
              label: "In force, year issued:"
            },
            {
              value: "awaiting_approval",
              label: "Awaiting approval"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "year_issued",
          type: "number_field",
          label: "Year issued",
          min: 1900,
          max: 2100,
          required: required,
          display_if: {
            [`${prefix}-insurance_history.$.status`]: "in_force"
          },
          errors: {
            invalid_value: "Enter a valid number",
            field_required: "Required"
          }
        },
        {
          id: "replaced",
          type: "radio_group",
          title: "Will this policy be replaced?",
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
          }
        },
        {
          id: "replaced_amount",
          type: "currency_field",
          label: "If yes, what amount?",
          currency: "CAD",
          required: required,
          display_if: {
            [`${prefix}-insurance_history.$.replaced`]: "yes"
          },
          errors: {
            field_required: "Required"
          }
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-other_insurance`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-insurance_history` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-declined_history`,
      type: "radio_group",
      title: "9.8 Has an application for life, health, disability income or critical illness insurance on any of the people to be insured ever been declined, postponed or accepted on a basis other than applied for?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-declined_history` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-declined_details`,
      type: "free_text_field",
      label: "If yes, provide the date, name of insurer and details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-declined_history`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-declined_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_7`,
      type: "radio_group",
      title: "14.7 Have you ever had an application for life, disability income, disability buy/sell, critical illness, long-term care or overhead expense insurance declined, post-poned, modified or accepted on a basis other than what you applied for?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_7` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_7_details`,
      type: "free_text_field",
      label: "If yes, provide date, reason, insurer, type of insurance and decision",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_7`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_7_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_8`,
      type: "radio_group",
      title: "14.8 Do you have any individual life, critical illness (CI), long-term care (LTC), overhead expense (OE) or disability buy/sell insurance; or do you have any individual, association, group, or other disability income (DI) insurance in force, pending or contemplated?",
      options: [
        {
          value: "yes",
          label: "Yes, complete the following"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_8` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_insurance`,
      type: "multi_sub_form",
      title: "Details of insurance in force or applied for",
      max: 3,
      button_text: "Add a policy",
      remove_text: "Remove",
      fields: [
        {
          id: "company",
          type: "radio_group",
          title: "Name of company",
          options: [
            {
              value: "canada_life",
              label: "Canada Life"
            },
            {
              value: "other",
              label: "Other:"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "other_company",
          type: "free_text_field",
          label: "Other company",
          required: required,
          display_if: {
            [`${prefix}-a8908_insurance.$.company`]: "other"
          },
          errors: {
            field_required: "Required"
          },
          max_length: 20
        },
        {
          id: "purpose",
          type: "radio_group",
          title: "Personal or business",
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
          }
        },
        {
          id: "type",
          type: "radio_group",
          title: "Type of insurance",
          options: [
            {
              value: "life",
              label: "Life"
            },
            {
              value: "ci",
              label: "CI"
            },
            {
              value: "di_oe",
              label: "DI/OE"
            },
            {
              value: "ltc",
              label: "LTC"
            },
            {
              value: "di_buy_sell",
              label: "DI buy/sell"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "amount",
          type: "currency_field",
          label: "Amount of insurance (for disability, the monthly benefit)",
          currency: "CAD",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "di_benefit_period",
          type: "free_text_field",
          label: "Disability: benefit period",
          required: required,
          display_if: {
            [`${prefix}-a8908_insurance.$.type`]: {
              $in: [
                "di_oe",
                "di_buy_sell"
              ]
            }
          },
          errors: {
            field_required: "Required"
          },
          max_length: 6
        },
        {
          id: "di_waiting_period",
          type: "free_text_field",
          label: "Disability: waiting period",
          required: required,
          display_if: {
            [`${prefix}-a8908_insurance.$.type`]: {
              $in: [
                "di_oe",
                "di_buy_sell"
              ]
            }
          },
          errors: {
            field_required: "Required"
          },
          max_length: 6
        },
        {
          id: "di_taxable",
          type: "radio_group",
          title: "Disability: are the benefits taxable?",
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
            [`${prefix}-a8908_insurance.$.type`]: {
              $in: [
                "di_oe",
                "di_buy_sell"
              ]
            }
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "status",
          type: "radio_group",
          title: "Status of policy",
          options: [
            {
              value: "in_force",
              label: "In force, year issued:"
            },
            {
              value: "pending",
              label: "Pending or conditional"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "year_issued",
          type: "number_field",
          label: "Year issued",
          min: 1900,
          max: 2100,
          required: required,
          display_if: {
            [`${prefix}-a8908_insurance.$.status`]: "in_force"
          },
          errors: {
            invalid_value: "Enter a valid number",
            field_required: "Required"
          }
        },
        {
          id: "change",
          type: "radio_group",
          title: "Will coverage be changed or replaced?",
          options: [
            {
              value: "no",
              label: "No"
            },
            {
              value: "changed",
              label: "Changed (provide details)"
            },
            {
              value: "replaced",
              label: "Replaced (if replacing a Canada Life, London Life or Great-West Life policy, complete section 10)"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "changed_details",
          type: "free_text_field",
          label: "Details of the change",
          required: required,
          display_if: {
            [`${prefix}-a8908_insurance.$.change`]: "changed"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "replacing_details",
          type: "free_text_field",
          label: "If replacing a Canada Life, London Life or Great-West Life policy: details",
          display_if: {
            [`${prefix}-a8908_insurance.$.change`]: "replaced"
          },
          max_length: 29
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_8`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_insurance` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_disclosure_forms`,
      type: "free_text_field",
      label: "Submit disclosure forms, as required. Provide the names of the forms submitted",
      max_length: 95,
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_disclosure_forms` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_total_adb_waiver`,
      type: "currency_field",
      label: "Life insurance: the total amount of accidental death benefit and waiver of premium currently in force with Canada Life and any other carrier",
      currency: "CAD",
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_total_adb_waiver` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
